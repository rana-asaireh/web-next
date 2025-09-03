import {hasPermissions, hasRoles} from '@users/_lib/utils/user-permissions';
import {IUseLoggedInUserPermissionsReturn} from '@users/_lib/models/roles-permissions.interface';
import {getUserFixedRolesNames} from '../utils/user-roles';
import {Role} from '../models/user-data.interface';
import {useCurrentUser} from './use-current-user';

const useLoggedInUserPermissions = (): IUseLoggedInUserPermissionsReturn => {
	const {
		currentUserPermissions: permissions,
		userFullData: currentLoggedUser,
		loading: isLoading
	} = useCurrentUser();
	const {roles} = currentLoggedUser || {};
	const userType = currentLoggedUser?.type;
	const currentUserFixedRolesNames = getUserFixedRolesNames({
		roles: roles as Role[]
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
