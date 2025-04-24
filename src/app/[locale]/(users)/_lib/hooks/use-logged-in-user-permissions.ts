import useJbFetch from '@/core/hooks/use-jb-fetch';
import {useEffect, useState} from 'react';
import {ROLES_PERMISSIONS_APIS} from '@users/_lib/constants/apis';
import {
	extractUserPermissionsKeys,
	hasPermissions
} from '@users/_lib/utils/user-permissions';
import {
	IUseLoggedInUserPermissionsReturn,
	IUserRolesPermissions
} from '@users/_lib/models/roles-permissions.interface';
import {USER_TYPE} from '@/core/constants/general';
import {useCurrentUser} from '@core/context/current-user-provider';

const useLoggedInUserPermissions = (): IUseLoggedInUserPermissionsReturn => {
	const {user: currentLoggedUser, loading: isLoading} = useCurrentUser();
	const [permissions, setPermissions] = useState<string[] | null>(null);
	const userType = currentLoggedUser?.type;

	const isAllowedUserTypeToPerformAction = ({
		userTypes
	}: {
		userTypes: string[];
	}): boolean => {
		if (!currentLoggedUser) return false;

		return userTypes?.includes(userType as string);
	};

	const {data, isLoading: permissionsLoading} =
		useJbFetch<IUserRolesPermissions>({
			url: ROLES_PERMISSIONS_APIS.GET_LOGGED_USER_ROLES_PERMISSIONS,
			shouldHitApi: isAllowedUserTypeToPerformAction({
				userTypes: [USER_TYPE.EMPLOYEE]
			})
		});

	useEffect(() => {
		if (data) {
			setPermissions(
				extractUserPermissionsKeys({
					permissions: data?.permissions as {key: string}[]
				})
			);
		}
	}, [data]);

	const hasPermission = ({
		requiredPermissions
	}: {
		requiredPermissions: string[];
	}): boolean => {
		return hasPermissions({
			requiredPermissions,
			userPermissions: permissions
		});
	};

	return {
		isLoading: isLoading || permissionsLoading,
		permissions,
		currentLoggedUser,
		hasPermission,
		isAllowedUserTypeToPerformAction
	};
};

export default useLoggedInUserPermissions;
