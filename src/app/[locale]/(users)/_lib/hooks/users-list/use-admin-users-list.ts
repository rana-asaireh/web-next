import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {useSearchParams} from 'next/navigation';
import {
	ISettingsUsersListResponse,
	IUseUsersList
} from '@/app/[locale]/(users)/_lib/models/admin-users-list.interface';

export const useAdminUsersList = (): IUseUsersList => {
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
		url: `${ADMIN_USERS_APIS.GET_USERS_LIST}?${queryString}`
	});

	return {
		settingsUsersListData,
		isLoadingSettingsUsersList,
		settingsUsersListError
	};
};
