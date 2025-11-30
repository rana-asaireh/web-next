import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IUserRolesList,
	IUseUserRolesList
} from '@settings/_lib/models/user-roles.interface';
import {ROLES_LINKS} from '@settings/_lib/constants/api';
import {useSearchParams} from 'next/navigation';

export const useUserRolesList = (): IUseUserRolesList => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const apiUrl = `${ROLES_LINKS.GET_ALL_ROLES}?${queryString}&sort=fixed:desc&limit=12`;
	const {
		data: userRolesListData,
		error: userRolesListError,
		isLoading: isLoadingUserRolesList
	} = useKbFetch<IUserRolesList>({
		url: apiUrl
	});

	return {
		userRolesListData,
		isLoadingUserRolesList,
		userRolesListError
	};
};
