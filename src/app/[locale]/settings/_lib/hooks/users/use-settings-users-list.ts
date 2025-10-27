import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {USERS_SETTINGS_LINKS} from '@settings/_lib/constants/api';
import {useSearchParams} from 'next/navigation';
import {
	ISettingsUsersListResponse,
	IUseSettingsUsersList
} from '@settings/_lib/models/settings.users.interface';

export const useSettingsUsersList = (): IUseSettingsUsersList => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	if (!params.get('status')) params.append('status', 'active');
	const queryString = params.toString();

	const apiUrl = `${USERS_SETTINGS_LINKS.GET_USERS_LIST}?${queryString}`;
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
