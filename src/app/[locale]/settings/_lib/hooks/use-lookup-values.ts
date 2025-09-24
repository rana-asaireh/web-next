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
 * Builds the API url with type, value and query string
 */
const buildUrl = ({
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
	const typeParam = lookupType ? `type=${lookupType}&limit=50` : '';
	const baseUrl = `${SETTINGS_LOOKUPS_API_LINKS.GET_LOOKUPS}/${lookupValue}?${typeParam}&sort=${
		listOrder
	}`;

	return queryString
		? `${baseUrl}${baseUrl.includes('?') ? '&' : '?'}${queryString.slice(1)}`
		: baseUrl;
};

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
	normalizeValue?: string;
	t: ITranslateFunction;
}): IUseLookupValuesReturn => {
	const {lookupType, lookupValue = 'countries'} =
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
	const url = useMemo(
		() =>
			buildUrl({
				lookupType,
				lookupValue,
				queryString,
				listOrder
			}),
		[lookupType, lookupValue, queryString, listOrder]
	);

	const {data, isLoading, error} = useKbFetch<ILookups>({
		url,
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

export default useLookupValues;
