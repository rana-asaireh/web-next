'use client';

import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {Errors} from '@bloovo/web-core/models';
import {FOLDERS_APIS} from '@folders/_lib/constants/apis';
import {FOLDERS_QUERY_KEYS} from '@folders/_lib/constants/constant';
import {IFolderList} from '@folders/_lib/models/folders-list.interface';

export const useFoldersList = (): {
	foldersData?: IFolderList;
	isLoading: boolean;
	error?: Errors | null;
	queryString: string;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);

	if (!params.get(FOLDERS_QUERY_KEYS.PAGE)) params.append(FOLDERS_QUERY_KEYS.PAGE, '1');
	if (!params.get(FOLDERS_QUERY_KEYS.STATUS)) params.set(FOLDERS_QUERY_KEYS.STATUS, 'active');

	// Map 'term' to 'name' for API compatibility (Angular uses 'name' parameter)
	const term = params.get(FOLDERS_QUERY_KEYS.TERM);
	if (term) {
		params.delete(FOLDERS_QUERY_KEYS.TERM);
		params.set('name', term);
	}

	const queryString = params.toString();

	const {
		data: foldersData,
		isLoading,
		error
	} = useKbFetch<IFolderList>({
		url: `${FOLDERS_APIS.GET_ALL_FOLDERS}?${queryString}`
	});

	return {
		foldersData,
		isLoading,
		error,
		queryString
	};
};
