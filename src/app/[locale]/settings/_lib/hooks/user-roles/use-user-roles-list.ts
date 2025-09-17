import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IUserRolesList,
	IUseUserRolesList
} from '@settings/_lib/models/user-roles.interface';
import {ROLES_LINKS} from '@settings/_lib/constants/api';
import {useSearchParams} from 'next/navigation';
import {RECORD_STATUS_OPTIONS} from '@settings/_lib/constants/record-status.constants';

export const useUserRolesList = ({
	defaultStatus = RECORD_STATUS_OPTIONS.ACTIVE
}: {
	defaultStatus?: string;
}): IUseUserRolesList => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('status')) params.append('status', defaultStatus);
	const queryString = params.toString();

	const apiUrl = `${ROLES_LINKS.GET_ALL_ROLES}?${queryString}&sort=fixed:desc`;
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
