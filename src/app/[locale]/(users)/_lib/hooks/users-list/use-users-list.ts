import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {USERS_SETTINGS_LINKS} from '@users/_lib/constants/apis';
import {useSearchParams} from 'next/navigation';
import {
	ISettingsUsersListResponse,
	IUseUsersList
} from '@/app/[locale]/(users)/_lib/models/users-list.interface';

export const useUsersList = (): IUseUsersList => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	if (!params.get('status')) params.append('status', 'active');
	const queryString = params.toString();

	const {
		data: settingsUsersListData,
		error: settingsUsersListError,
		isLoading: isLoadingSettingsUsersList
	} = useKbFetch<ISettingsUsersListResponse>({
		url: `${USERS_SETTINGS_LINKS.GET_USERS_LIST}?${queryString}`
	});

	return {
		settingsUsersListData,
		isLoadingSettingsUsersList,
		settingsUsersListError
	};
};
