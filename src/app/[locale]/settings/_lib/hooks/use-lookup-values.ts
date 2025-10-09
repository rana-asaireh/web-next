'use client';

import {useMemo, useState} from 'react';
import {useParams} from 'next/navigation';
import {useDisclosure} from '@mantine/hooks';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {
	ILookups,
	ILookup,
	IUseLookupValuesReturn
} from '../models/lookups.interface';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import useLookupItemActions from './use-lookup-item-actions';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {LookupsType, LookupsValues} from '../models/lookups.type';
import {buildLookupUrl} from '../utils/lookups';
import {useLookupDraggableItems} from './use-lookup-draggable-items';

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
 *   isAddLookupModalShown,
 *   setShowAddLookupModal,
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
	selectedItemId,
	t
}: {
	searchParams: Record<string, string | string[]>;
	listOrder?: string;
	shouldHitLookupsListApi?: boolean;
	normalizeValue?: LookupsValues;
	selectedItemId?: string;
	t: ITranslateFunction;
}): IUseLookupValuesReturn => {
	const {lookupType, lookupValue} =
		useParams<{lookupType: LookupsType; lookupValue: LookupsValues}>() ??
		{};

	// modal state
	const [isAddLookupModalShown, {open: openAddModal, close: closeAddModal}] =
		useDisclosure(false);
	const [
		isEditLookupModalShown,
		{open: openEditModal, close: closeEditModal}
	] = useDisclosure(false);

	const [selectedItem, setSelectedItem] = useState<
		ILookup | IKbListCardItem | null
	>(null);

	// build API url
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

	// fetch list data
	const {data, isLoading, error} = useKbFetch<ILookups>({
		url: lookupUrl,
		shouldHitApi: shouldHitLookupsListApi
	});

	const {deleteItem} = useLookupItemActions({
		t,
		normalizeValue,
		selectedItemId: selectedItemId || selectedItem?._id,
		searchParams
	});
	const handleDelete = async ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => {
		await deleteItem({id: item?._id, restore: actionType !== 'delete'});
	};

	// use drag/drop hook
	const {draggableItems, setDraggableItems, handleReorder} =
		useLookupDraggableItems({lookupType, lookupValue});

	return {
		lookupsData: data,
		lookupsLoading: isLoading,
		LookupsError: error,
		queryString,
		lookupType,
		lookupValue,
		url: lookupUrl,
		isAddLookupModalShown,
		isEditLookupModalShown,
		selectedItem,
		draggableItems,
		setShowAddLookupModal: (val: boolean) =>
			val ? openAddModal() : closeAddModal(),
		setShowEditLookupModal: (val: boolean) =>
			val ? openEditModal() : closeEditModal(),
		setSelectedItem,
		setDraggableItems,
		handleReorder,
		handleDelete
	};
};

export default useLookupValues;
