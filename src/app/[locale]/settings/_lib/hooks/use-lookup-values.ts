'use client';

import {useMemo, useState} from 'react';
import {useParams} from 'next/navigation';
import {useDisclosure} from '@mantine/hooks';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	convertSearchParamsToQueryString,
	showDangerToast
} from '@bloovo/web-core/utils';
import {
	ILookups,
	ILookup,
	IUseLookupValuesReturn
} from '../models/lookups.interface';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import useLookupItemActions from './use-lookup-item-actions';
import {kbFetch} from '@bloovo/web-core/utils';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {SETTINGS_LOOKUPS_API_LINKS} from '@settings/_lib/constants/api';
import {LookupsType, LookupsValues} from '../models/lookups.type';

/**
 * Builds the API lookupUrl with type, value and query string
 */
const buildLookupUrl = ({
	lookupType,
	lookupValue,
	queryString,
	listOrder = 'created_at:desc'
}: {
	lookupType?: LookupsType;
	lookupValue?: LookupsValues;
	queryString: string;
	listOrder?: string;
}) => {
	const baseUrl = `${SETTINGS_LOOKUPS_API_LINKS.GET_LOOKUPS({lookupType: lookupType as LookupsType, lookupValue: lookupValue as LookupsValues})}&sort=${
		listOrder
	}&limit=50`;

	return queryString
		? `${baseUrl}${baseUrl.includes('?') ? '&' : '?'}${queryString.slice(1)}`
		: baseUrl;
};

/**
 * Custom hook `useLookupValues`
 *
 * This hook manages fetching, displaying, and interacting with lookup values in the settings module.
 * It abstracts away all the state management for lookups list screens, including:
 *
 * - Reading `lookupType` and `lookupValue` from Next.js route params.
 * - Building the API URL dynamically with filters, sorting, and query strings.
 * - Fetching lookups list data using `useKbFetch`.
 * - Supporting drag-and-drop reordering of lookup items and persisting changes to the backend.
 *
 * Returns all the required states, handlers, and data for rendering a lookup values list page.
 *
 * Example usage:
 * ```tsx
 * const {
 *   lookupsData,
 *   lookupsLoading,
 *   showAddModal,
 *   setShowAddModal,
 *   handleDelete,
 *   handleReorder,
 * } = useLookupValues({ searchParams, listOrder, shouldHitLookupsListApi: true, t });
 * ```
 */

const useLookupValues = ({
	searchParams,
	listOrder,
	shouldHitLookupsListApi = false,
	normalizeValue,
	t
}: {
	searchParams: Record<string, string | string[]>;
	listOrder?: string;
	shouldHitLookupsListApi?: boolean;
	normalizeValue?: LookupsValues;
	t: ITranslateFunction;
}): IUseLookupValuesReturn => {
	const {lookupType, lookupValue} =
		useParams<{lookupType: LookupsType; lookupValue: LookupsValues}>() ??
		{};

	const [showAddModal, {open: openAddModal, close: closeAddModal}] =
		useDisclosure(false);
	const [showEditModal, {open: openEditModal, close: closeEditModal}] =
		useDisclosure(false);

	const [selectedItem, setSelectedItem] = useState<
		ILookup | IKbListCardItem | null
	>(null);

	// drag/drop states
	const [draggableItems, setDraggableItems] = useState<ILookup[]>([]);
	const queryString = convertSearchParamsToQueryString({searchParams});
	const lookupUrl = useMemo(
		() =>
			buildLookupUrl({
				lookupType,
				lookupValue,
				queryString,
				listOrder
			}),
		[lookupType, lookupValue, queryString, listOrder]
	);

	const {data, isLoading, error} = useKbFetch<ILookups>({
		url: lookupUrl,
		shouldHitApi: shouldHitLookupsListApi
	});

	const {deleteItem} = useLookupItemActions({t, normalizeValue});

	const handleDelete = async ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => {
		await deleteItem({id: item?._id, restore: actionType !== 'delete'});
	};

	/**
	 * Finds the item that was moved between the original list and the new list.
	 */
	const getMovedItem = ({
		newItems,
		originalItems
	}: {
		newItems: ILookup[];
		originalItems: ILookup[];
	}): ILookup | undefined => {
		return newItems.find(
			(item, index) => item._id !== originalItems[index]?._id
		);
	};

	/**
	 * Gets the new index of a dragged item in the updated list.
	 */
	const getNewDraggedItemIndex = ({
		newItems,
		movedItem
	}: {
		newItems: ILookup[];
		movedItem: ILookup;
	}): number => {
		return newItems.findIndex((item) => item._id === movedItem._id);
	};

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
					payload: {
						...updatedItem
					}
				}
			);
		} catch (error) {
			showDangerToast({message: (error as Error).message});
			setDraggableItems(originalItems);
		}
	};

	return {
		lookupsData: data,
		lookupsLoading: isLoading,
		LookupsError: error,
		queryString,
		lookupType,
		lookupValue,
		url: lookupUrl,
		showAddModal,
		showEditModal,
		selectedItem,
		draggableItems,
		setShowAddModal: (val: boolean) =>
			val ? openAddModal() : closeAddModal(),
		setShowEditModal: (val: boolean) =>
			val ? openEditModal() : closeEditModal(),
		setSelectedItem,
		setDraggableItems,
		handleReorder,
		handleDelete
	};
};

export default useLookupValues;
