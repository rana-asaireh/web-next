import {hasPermissions, hasRoles} from '@users/_lib/utils/user-permissions';
import {IUseLoggedInUserPermissionsReturn} from '@users/_lib/models/roles-permissions.interface';
import {getUserFixedRolesNames} from '../utils/user-roles';
import {IRole} from '../models/user-data.interface';
import {useCurrentUserContext} from '@/providers/current-user-provider';

const useLoggedInUserPermissions = (): IUseLoggedInUserPermissionsReturn => {
	const {
		permissions,
		userFullData: currentLoggedUser,
		loading: isLoading
	} = useCurrentUserContext();
	const {roles} = currentLoggedUser || {};
	const userType = currentLoggedUser?.type;
	const currentUserFixedRolesNames = getUserFixedRolesNames({
		roles: roles as IRole[]
	});

	const isAllowedUserTypeToPerformAction = ({
		userTypes
	}: {
		userTypes: string[];
	}): boolean => {
		if (!currentLoggedUser) return false;

		return userTypes?.includes(userType as string);
	};

	const hasPermission = ({
		requiredPermissions
	}: {
		requiredPermissions: string[];
	}): boolean => {
		return hasPermissions({
			requiredPermissions,
			userPermissions: permissions as string[]
		});
	};

	const hasRole = ({requiredRoles}: {requiredRoles: string[]}): boolean => {
		return hasRoles({
			requiredRoles,
			userRoles: currentUserFixedRolesNames
		});
	};

	return {
		isLoading,
		permissions: permissions as string[],
		currentLoggedUser,
		hasPermission,
		hasRole,
		isAllowedUserTypeToPerformAction
	};
};

export default useLoggedInUserPermissions;
