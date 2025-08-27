'use client';

import {useMemo, useState} from 'react';
import {useParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	convertSearchParamsToQueryString,
	showDangerToast
} from '@bloovo/web-core/utils';
import {
	IElasticHit,
	ILookupsDropdownsData,
	IUseDropdownValuesReturn
} from '../models/lookups.interface';
import {formatElasticHits} from '../utils/lookups';
import {normalizeString} from '@core-adapter/_lib/utils/general';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import useDropdownItemActions from './use-dropdown-item-actions';
import {kbFetch} from '@bloovo/web-core/utils';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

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
	const normalizedType = normalizeString({text: lookupType});
	const typeParam = normalizedType ? `type=${normalizedType}` : '';
	const baseUrl = `/${lookupValue}?${typeParam}&sort=${isDragList ? 'order:asc' : 'created_at:desc'}`;

	return queryString
		? `${baseUrl}${baseUrl.includes('?') ? '&' : '?'}${queryString.slice(1)}`
		: baseUrl;
};

const useDropdownValues = ({
	searchParams,
	isDragList,
	shouldHitLookupsListApi = false,
	t
}: {
	searchParams: Record<string, string | string[]>;
	isDragList?: boolean;
	shouldHitLookupsListApi?: boolean;
	t: ITranslateFunction;
}): IUseDropdownValuesReturn => {
	const {lookupType, lookupValue} = useParams() ?? {};
	const [openAdd, setOpenAdd] = useState(false);
	const [openEdit, setOpenEdit] = useState(false);
	const [selectedItem, setSelectedItem] = useState<
		IElasticHit | IKbListCardItem | null
	>(null);

	// drag/drop states
	const [items, setItems] = useState<IElasticHit[]>([]);
	const queryString = convertSearchParamsToQueryString({searchParams});
	const url = useMemo(
		() =>
			buildUrl({
				lookupType: lookupType as string,
				lookupValue: lookupValue as string,
				queryString,
				isDragList
			}),
		[lookupType, lookupValue, queryString, isDragList]
	);

	const {data, isLoading, error} = useKbFetch<ILookupsDropdownsData>({
		url,
		shouldHitApi: shouldHitLookupsListApi
	});
	const {deleteItem} = useDropdownItemActions({t});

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
		newItems: IElasticHit[];
		originalItems: IElasticHit[];
	}) => {
		setItems(newItems);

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
				`/${lookupValue}/${updatedItem._id}?type=${normalizeString({text: lookupType as string})}`,
				{
					method: 'PUT',
					body: JSON.stringify({
						...updatedItem
					})
				}
			);

			await revalidateByBaseApiKeys({
				keysToRevalidate: [`/${lookupValue}`],
				revalidate: true
			});
		} catch (error) {
			showDangerToast({message: (error as Error).message});
			setItems(originalItems);
		}
	};

	return {
		data: formatElasticHits({hits: data?.hits}),
		isLoading,
		error,
		queryString,
		lookupType: normalizeString({text: lookupType as string}),
		lookupValue: lookupValue as string,
		url,
		openAdd,
		openEdit,
		selectedItem,
		items,
		setOpenAdd,
		setOpenEdit,
		setSelectedItem,
		setItems,
		handleReorder,
		handleDelete
	};
};

export default useDropdownValues;
