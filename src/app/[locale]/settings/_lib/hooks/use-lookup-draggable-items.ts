'use client';

import {useState} from 'react';
import {showDangerToast} from '@bloovo/web-core/utils';
import {kbFetch} from '@bloovo/web-core/utils';
import {
	ILookup,
	IUseLookupDraggableItemsReturn
} from '../models/lookups.interface';
import {LookupsType, LookupsValues} from '../models/lookups.type';

/**
 * Custom hook to manage draggable reordering of lookup items
 * and persist the new order to the backend.
 */
export const useLookupDraggableItems = ({
	lookupType,
	lookupValue
}: {
	lookupType?: LookupsType;
	lookupValue?: LookupsValues;
}): IUseLookupDraggableItemsReturn => {
	const [draggableItems, setDraggableItems] = useState<ILookup[]>([]);

	/**
	 * Finds which item was moved by comparing old vs new indices.
	 * (Fixes the "drag first item down sends second" bug.)
	 */
	const getMovedItem = ({
		newItems,
		originalItems
	}: {
		newItems: ILookup[];
		originalItems: ILookup[];
	}): ILookup | undefined => {
		for (const prev of originalItems) {
			const oldIndex = originalItems.findIndex((i) => i._id === prev._id);
			const newIndex = newItems.findIndex((i) => i._id === prev._id);
			if (oldIndex !== newIndex && newIndex !== -1) {
				return newItems[newIndex]; // the actually moved item
			}
		}

		return undefined;
	};

	/**
	 * Calculates a correct target `order` for a moved item.
	 * - End   → last.order + 1
	 * - Start → first.order - 1
	 * - Middle→ place AFTER the item BEFORE the drop index
	 */
	const calculateTargetOrder = ({
		movedId,
		newIndex,
		referenceItems
	}: {
		movedId: string;
		newIndex: number;
		referenceItems: ILookup[];
	}): number => {
		const remainingItems = referenceItems.filter(
			(item) => item._id !== movedId
		);
		const isMovingToEnd = newIndex >= remainingItems.length;
		const isMovingToStart = newIndex <= 0;

		// End
		if (isMovingToEnd) {
			const last = remainingItems[remainingItems.length - 1];

			return (last?.order ?? 0) + 1;
		}

		// Start
		if (isMovingToStart) {
			const first = remainingItems[0];

			return (first?.order ?? 1) - 1;
		}

		// Middle → anchor to BEFORE neighbor
		const beforeNeighbor = remainingItems[newIndex - 1];
		if (beforeNeighbor?.order != null) {
			return beforeNeighbor.order + 1;
		}

		// Fallback
		return newIndex + 1;
	};

	/**
	 * Handles reordering and persists the change to backend.
	 */
	const handleReorder = async ({
		newItems,
		originalItems: prevItems
	}: {
		newItems: ILookup[];
		originalItems: ILookup[];
	}) => {
		setDraggableItems(newItems);

		const movedItem = getMovedItem({newItems, originalItems: prevItems});
		if (!movedItem) return;

		const newIndex = newItems.findIndex((i) => i._id === movedItem._id);

		const targetOrder = calculateTargetOrder({
			movedId: movedItem._id,
			newIndex,
			referenceItems: prevItems
		});

		const updatedItem: ILookup = {
			...movedItem,
			name: movedItem[lookupType as keyof ILookup] as string,
			order: targetOrder
		};

		try {
			await kbFetch(
				`/${lookupValue}/${updatedItem._id}?type=${lookupType}`,
				{
					method: 'PUT',
					payload: updatedItem
				}
			);
		} catch (error) {
			showDangerToast({message: (error as Error).message});
			setDraggableItems(prevItems); // rollback
		}
	};

	return {
		draggableItems,
		setDraggableItems,
		handleReorder
	};
};
