'use client';

import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {Errors} from '@bloovo/web-core/models';
import {FOLDERS_APIS} from '@folders/_lib/constants/apis';
import {IFolderList} from '@folders/_lib/models/folder.interface';

export const useFoldersList = (): {
	foldersData?: IFolderList;
	isLoading: boolean;
	error?: Errors | null;
	queryString: string;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	// if (!params.get('status')) params.set('status', 'active');
	// Map 'term' to 'name' for API compatibility (Angular uses 'name' parameter)
	// const term = params.get('term');
	// if (term) {
	// 	params.delete('term');
	// 	params.set('name', term);
	// }
	const queryString = params.toString();
	const {
		data: foldersData,
		isLoading,
		error
	} = useKbFetch<IFolderList>({
		url: `${FOLDERS_APIS.GET_ALL_FOLDERS}?${queryString}&limit=12`
	});

	return {
		foldersData,
		isLoading,
		error,
		queryString
	};
};
