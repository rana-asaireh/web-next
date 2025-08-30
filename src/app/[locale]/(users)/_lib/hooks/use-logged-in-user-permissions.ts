import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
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
import {useCurrentUser} from '@/providers/current-user-provider';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IPermission} from '../models/permissions.interface';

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
		useKbFetch<IUserRolesPermissions>({
			url: ROLES_PERMISSIONS_APIS.GET_LOGGED_USER_ROLES_PERMISSIONS,
			shouldHitApi: isAllowedUserTypeToPerformAction({
				// TODO:: Will removed later
				userTypes: [USER_TYPE.ADMIN]
			})
		});

	useEffect(() => {
		if (data) {
			setPermissions(
				extractUserPermissionsKeys({
					// TODO: Temporary fix to bypass lint error.
					// We should use IPermission[] instead of unknown, but this hook is currently unused.
					// Needs refactoring when reintroduced.
					permissions: data?.permissions as unknown as IPermission[]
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
