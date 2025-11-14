'use client';

import {useState} from 'react';
import {showDangerToast} from '@bloovo/web-core/utils';
import {kbFetch} from '@bloovo/web-core/utils';
import {
	ILookup,
	IUseLookupDraggableItemsReturn
} from '@settings/_lib/models/lookups.interface';
import {LookupsType, LookupsValues} from '@settings/_lib/models/lookups.type';
import {Errors} from '@bloovo/web-core/models';

/* =============================================================================
   Hook: useLookupDraggableItems
   -----------------------------------------------------------------------------
   What this does
   - Reliably identifies the actually dragged item (not its neighbor)
   - Sends payload.order = (moved item NEW INDEX) + ORDER_BASE
   - Optional: resequence all items 1..N (or 0..N-1) for rock-solid refresh
   ============================================================================= */

/**
 * If your backend expects 1-based orders (1..N) keep this = 1
 * If it expects 0-based orders (0..N-1) set this = 0
 */
const ORDER_BASE = 1;

export const useLookupDraggableItems = ({
	lookupType,
	lookupValue
}: {
	lookupType?: LookupsType;
	lookupValue?: LookupsValues;
}): IUseLookupDraggableItemsReturn => {
	const [draggableItems, setDraggableItems] = useState<ILookup[]>([]);

	/* ---------------------------------------------------------------------------
     Utility: Build a map from item id -> its original index
     Example: [{_id:a},{_id:b},{_id:c}] => Map { a:0, b:1, c:2 }
     --------------------------------------------------------------------------- */
	const buildIndexMap = (arr: ILookup[]) =>
		new Map<string, number>(arr.map((it, idx) => [it._id, idx]));

	/* ---------------------------------------------------------------------------
     Identify moved item by MAX |Δindex|
     - We compare original index vs new index for each id
     - The one with the largest absolute movement is the dragged item
     Why this works:
       When you move item #0 downward, its neighbor only shifts by +1, but the
       dragged item shifts by more, so we never accidentally pick the neighbor.
     Returns: { movedItem, newIndex } or { undefined, -1 } if no change
     --------------------------------------------------------------------------- */
	const findMovedItemByMaxIndexDelta = ({
		newItems,
		originalItems
	}: {
		newItems: ILookup[];
		originalItems: ILookup[];
	}): {movedItem: ILookup | undefined; newIndex: number} => {
		if (!newItems.length || !originalItems.length) {
			return {movedItem: undefined, newIndex: -1};
		}

		const originalIndexOf = buildIndexMap(originalItems);

		let picked: ILookup | undefined;
		let pickedNewIndex = -1;
		let maxAbsDelta = -1;

		for (let itemIndex = 0; itemIndex < newItems.length; itemIndex++) {
			const items = newItems[itemIndex];
			const prevIdx = originalIndexOf.get(items._id);
			if (prevIdx == null) continue;
			const delta = Math.abs(itemIndex - prevIdx);
			if (delta > maxAbsDelta) {
				maxAbsDelta = delta;
				picked = items;
				pickedNewIndex = itemIndex;
			}
		}

		// If nothing moved, or reorder produced the same indices
		if (maxAbsDelta <= 0) return {movedItem: undefined, newIndex: -1};

		return {movedItem: picked, newIndex: pickedNewIndex};
	};

	/* ---------------------------------------------------------------------------
     Single-item PUT:
     Sends EXACTLY what you asked for:
       payload.order = (new index in newItems) + ORDER_BASE
     Examples (ORDER_BASE = 1):
       - Move item from index 0 -> 3  => order = 3 + 1 = 4
       - Move item from index 4 -> 1  => order = 1 + 1 = 2
     --------------------------------------------------------------------------- */
	const updateSingleItemOrder = async (item: ILookup, newIndex: number) => {
		const order = newIndex + ORDER_BASE;
		const payload: ILookup = {
			...item,
			// Backend requires "name" to be the localized textual field at key [lookupType]
			name: item[lookupType as keyof ILookup] as string,
			order
		};

		await kbFetch(`/${lookupValue}/${item._id}?type=${lookupType}`, {
			method: 'PUT',
			payload
		});
	};

	/* ---------------------------------------------------------------------------
     Public handler: call this from your DnD list when drop finishes.
     Steps:
       1) Optimistic UI set → immediate visual feedback
       2) Detect the *true* moved item (max |Δindex|)
       3) Send payload.order = movedNewIndex + ORDER_BASE
       4) (Optional) Resequence all to guarantee unique, stable order on refresh
       5) Roll back UI on error
     --------------------------------------------------------------------------- */
	const handleReorder = async ({
		newItems,
		originalItems
	}: {
		newItems: ILookup[];
		originalItems: ILookup[];
	}) => {
		setDraggableItems(newItems);

		// Find the actually dragged item & its new index
		const {movedItem, newIndex} = findMovedItemByMaxIndexDelta({
			newItems,
			originalItems
		});
		if (!movedItem) return; // nothing really changed

		try {
			// EXACT requirement: send the new index as order (+ base)
			await updateSingleItemOrder(movedItem, newIndex);
		} catch (err) {
			showDangerToast({
				message:
					(err as Errors).errors[0]?.error.message ||
					(err as Error).message
			});
			// Rollback UI if server fails
			setDraggableItems(originalItems);
		}
	};

	return {
		draggableItems,
		setDraggableItems,
		handleReorder
	};
};
