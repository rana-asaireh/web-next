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
	 * Finds which item was moved by comparing new and original arrays.
	 */
	const getMovedItem = ({
		newItems,
		originalItems
	}: {
		newItems: ILookup[];
		originalItems: ILookup[];
	}): ILookup | undefined =>
		newItems.find((item, index) => item._id !== originalItems[index]?._id);

	/**
	 * Gets the index of a specific item by its id.
	 */
	const getIndexById = (items: ILookup[], id: string): number =>
		items.findIndex((item) => item._id === id);

	/**
	 * Calculates a correct target `order` for a moved item.
	 * We pick the order of the item that will be AFTER the dropped item.
	 * - If dropped at the end → last.order + 1
	 * - If dropped at the start → make it smaller than the first (first.order - 1)
	 * - Otherwise → use the "after" neighbor's order (stable & predictable)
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
		// Remove the moved item to reason about neighbors cleanly
		const remainingItems = referenceItems.filter(
			(item) => item._id !== movedId
		);
		const isMovingToEnd = newIndex >= remainingItems.length;
		const isMovingToStart = newIndex <= 0;

		// Dropped to the very end
		if (isMovingToEnd) {
			const last = remainingItems[remainingItems.length - 1];

			// If list was size 0/1, fallback to 1
			return (last?.order ?? 0) + 1;
		}

		// Dropped to the very start
		if (isMovingToStart) {
			const first = remainingItems[0];

			// If your backend accepts negatives/decimals, you could pick first.order - 1
			// Otherwise 0 is usually safe if orders start at 1+
			return (first?.order ?? 1) - 1;
		}

		// Middle: choose the item that will be AFTER the dropped item
		const afterNeighbor = remainingItems[newIndex];
		if (afterNeighbor?.order != null) {
			return afterNeighbor.order;
		}

		// Fallback (should rarely happen)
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

		const newIndex = getIndexById(newItems, movedItem._id);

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
			// rollback to previous list
			setDraggableItems(prevItems);
		}
	};

	return {
		draggableItems,
		setDraggableItems,
		handleReorder
	};
};
