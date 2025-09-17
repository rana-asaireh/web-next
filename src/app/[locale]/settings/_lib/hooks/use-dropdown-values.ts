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
	IDropdownLookups,
	ILookup,
	IUseDropdownValuesReturn
} from '../models/lookups.interface';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import useDropdownItemActions from './use-dropdown-item-actions';
import {kbFetch} from '@bloovo/web-core/utils';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {SETTINGS_LOOKUPS_API_LINKS} from '@settings/_lib/constants/api';

/**
 * Builds the API url with type, value and query string
 */
const buildUrl = ({
	lookupType,
	lookupValue,
	queryString,
	isDragList = false
}: {
	lookupType?: string;
	lookupValue?: string;
	queryString: string;
	isDragList?: boolean;
}) => {
	const typeParam = lookupType ? `type=${lookupType}&limit=50` : '';
	const baseUrl = `${SETTINGS_LOOKUPS_API_LINKS.GET_LOOKUPS}/${lookupValue}?${typeParam}&sort=${
		isDragList ? 'order:asc' : 'created_at:desc'
	}`;

	return queryString
		? `${baseUrl}${baseUrl.includes('?') ? '&' : '?'}${queryString.slice(1)}`
		: baseUrl;
};

const useDropdownValues = ({
	searchParams,
	isDragList,
	shouldHitLookupsListApi = false,
	normalizeValue,
	t
}: {
	searchParams: Record<string, string | string[]>;
	isDragList?: boolean;
	shouldHitLookupsListApi?: boolean;
	normalizeValue?: string;
	t: ITranslateFunction;
}): IUseDropdownValuesReturn => {
	const {lookupType, lookupValue = 'countries'} =
		useParams<{lookupType: string; lookupValue: string}>() ?? {};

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
	const url = useMemo(
		() =>
			buildUrl({
				lookupType,
				lookupValue,
				queryString,
				isDragList
			}),
		[lookupType, lookupValue, queryString, isDragList]
	);

	const {data, isLoading, error} = useKbFetch<IDropdownLookups>({
		url,
		shouldHitApi: shouldHitLookupsListApi
	});

	const {deleteItem} = useDropdownItemActions({t, normalizeValue});

	const handleDelete = async ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => {
		await deleteItem({id: item?._id, restore: actionType !== 'delete'});
	};

	const handleReorder = async ({
		newItems,
		originalItems
	}: {
		newItems: ILookup[];
		originalItems: ILookup[];
	}) => {
		setDraggableItems(newItems);
		const movedItem = newItems.find(
			(item, index) => item._id !== originalItems[index]?._id
		);
		if (!movedItem) return;

		const newIndex = newItems.findIndex(
			(item) => item._id === movedItem._id
		);

		const updatedItem = {
			...movedItem,
			order: newIndex
		};

		try {
			await kbFetch(
				`/${lookupValue}/${updatedItem._id}?type=${lookupType}`,
				{
					method: 'PUT',
					body: JSON.stringify({
						...updatedItem
					})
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
		url,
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

export default useDropdownValues;
