'use client';

import {useState} from 'react';
import {showDangerToast} from '@bloovo/web-core/utils';
import {kbFetch} from '@bloovo/web-core/utils';
import {
	ILookup,
	IUseLookupDraggableItemsReturn
} from '../models/lookups.interface';
import {LookupsType, LookupsValues} from '../models/lookups.type';

export const useLookupDraggableItems = ({
	lookupType,
	lookupValue
}: {
	lookupType?: LookupsType;
	lookupValue?: LookupsValues;
}): IUseLookupDraggableItemsReturn => {
	const [draggableItems, setDraggableItems] = useState<ILookup[]>([]);

	/**
	 * Finds the item that was moved between the original list and the new list.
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
	 * Gets the new index of a dragged item in the updated list.
	 */
	const getNewDraggedItemIndex = ({
		newItems,
		movedItem
	}: {
		newItems: ILookup[];
		movedItem: ILookup;
	}): number => newItems.findIndex((item) => item._id === movedItem._id);

	/**
	 * Handles reordering and persists the change to the backend.
	 */
	const handleReorder = async ({
		newItems,
		originalItems
	}: {
		newItems: ILookup[];
		originalItems: ILookup[];
	}) => {
		setDraggableItems(newItems);
		const movedItem = getMovedItem({newItems, originalItems});
		if (!movedItem) return;

		const newIndex = getNewDraggedItemIndex({newItems, movedItem});

		const updatedItem = {
			...movedItem,
			order: newIndex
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
			setDraggableItems(originalItems);
		}
	};

	return {
		draggableItems,
		setDraggableItems,
		handleReorder
	};
};
