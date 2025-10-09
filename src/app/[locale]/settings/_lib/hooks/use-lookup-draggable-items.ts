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
	 * Calculates the new order value for a moved item
	 * based on its old and new positions in the list.
	 */
	const calculateNeighborOrder = ({
		oldIndex,
		newIndex,
		referenceItems
	}: {
		oldIndex: number;
		newIndex: number;
		referenceItems: ILookup[];
	}): number => {
		const calcIndex =
			(newIndex > oldIndex
				? newIndex
				: oldIndex - newIndex === 1
					? oldIndex
					: newIndex + 1) - 2;

		const safeIndex = Math.max(
			0,
			Math.min(calcIndex, referenceItems.length - 1)
		);

		return referenceItems[safeIndex]?.order ?? newIndex;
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

		const oldIndex = getIndexById(prevItems, movedItem._id);
		const newIndex = getIndexById(newItems, movedItem._id);

		const targetOrder = calculateNeighborOrder({
			oldIndex,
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
