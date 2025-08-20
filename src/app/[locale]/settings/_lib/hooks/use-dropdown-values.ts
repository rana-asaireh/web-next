'use client';

import {useMemo, useState} from 'react';
import {useParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	convertSearchParamsToQueryString,
	kbFetch,
	revalidateByExactMatchApiKeys,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {
	IElasticHit,
	ILookupsDropdownsData,
	IUseDropdownValuesReturn
} from '../models/lookups.interface';
import {formatElasticHits} from '../utils/lookups';
import {normalizeString} from '@core-adapter/_lib/utils/general';
import {IKbListCardItem} from '@bloovo/web-core/ui';

/**
 * Builds the API url with type, value and query string
 */
const buildUrl = ({
	dropdownType,
	dropdownValue,
	queryString
}: {
	dropdownType?: string;
	dropdownValue?: string;
	queryString: string;
}) => {
	const normalizedType = normalizeString({text: dropdownType});
	const typeParam = normalizedType ? `type=${normalizedType}` : '';
	const baseUrl = `/${dropdownValue}?${typeParam}`;

	return queryString
		? `${baseUrl}${baseUrl.includes('?') ? '&' : '?'}${queryString.slice(1)}`
		: baseUrl;
};

/**
 * Handles deletion or restoration of a dropdown value
 */
const handleDelete = async ({
	id,
	restore,
	url,
	setActionLoading
}: {
	id: string;
	restore?: boolean;
	url: string;
	setActionLoading: (val: boolean) => void;
}) => {
	setActionLoading(true);
	try {
		const deleteUrl = `/${id}?restore=${restore}`;
		await kbFetch(deleteUrl, {method: 'DELETE'});
		await revalidateByExactMatchApiKeys({keysToRevalidate: [url]});

		showSuccessToast({
			title: restore ? 'Restored' : 'Deleted',
			message: restore
				? 'Item restored successfully.'
				: 'Item deleted successfully.'
		}); //TODO: use translations
	} finally {
		setActionLoading(false);
	}
};

const useDropdownValues = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): IUseDropdownValuesReturn => {
	const {dropdownType, dropdownValue} = useParams() ?? {};
	const [actionLoading, setActionLoading] = useState(false);
	const [openAdd, setOpenAdd] = useState(false);
	const [openEdit, setOpenEdit] = useState(false);
	const [selectedItem, setSelectedItem] = useState<
		IElasticHit | IKbListCardItem | null
	>(null);

	const queryString = convertSearchParamsToQueryString({searchParams});

	const url = useMemo(
		() =>
			buildUrl({
				dropdownType: dropdownType as string,
				dropdownValue: dropdownValue as string,
				queryString
			}),
		[dropdownType, dropdownValue, queryString]
	);

	const {data, isLoading, error} = useKbFetch<ILookupsDropdownsData>({url});

	const deleteItem = (args: {id: string; restore?: boolean}) =>
		handleDelete({...args, url, setActionLoading});

	return {
		data: formatElasticHits({hits: data?.hits}),
		isLoading,
		error,
		queryString,
		dropdownType: normalizeString({text: dropdownType as string}),
		dropdownValue: dropdownValue as string,
		url,
		actionLoading,
		openAdd,
		openEdit,
		selectedItem,
		deleteItem,
		setOpenAdd,
		setOpenEdit,
		setSelectedItem
	};
};

export default useDropdownValues;
