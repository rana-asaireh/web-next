import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {USERS_LINKS} from '@settings/_lib/constants/api';
import {useSearchParams} from 'next/navigation';
import {
	ISettingsUsersListResponse,
	IUseSettingsUsersList
} from '@settings/_lib/models/settings.users.interface';

export const useSettingsUsersList = (): IUseSettingsUsersList => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	const queryString = params.toString();

	const apiUrl = `${USERS_LINKS.GET_USERS_LIST(queryString)}`;
	const {
		data: settingsUsersListData,
		error: settingsUsersListError,
		isLoading: isLoadingSettingsUsersList
	} = useKbFetch<ISettingsUsersListResponse>({
		url: apiUrl
	});

	return {
		settingsUsersListData,
		isLoadingSettingsUsersList,
		settingsUsersListError
	};
};
