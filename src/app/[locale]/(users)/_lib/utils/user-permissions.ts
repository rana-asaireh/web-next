import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IRole} from '../models/user-data.interface';
import {permission} from '@auth/_lib/utils/permission';
import {IPermission} from '../models/permissions.interface';

// Method to check if the user has super admin permission
export const hasSuperAdminPermission = ({userPermissions}: {userPermissions: string[] | null}): boolean => {
	return !!userPermissions?.includes(USER_PERMISSIONS.SUPER_ADMIN);
};

// Method to check if the user has at least one of the required permissions
export const hasPermissions = ({
	requiredPermissions,
	userPermissions
}: {
	requiredPermissions: string[];
	userPermissions: string[] | null;
}): boolean => {
	if (!userPermissions) return false;

	return (
		hasSuperAdminPermission({userPermissions}) ||
		requiredPermissions?.some((permission) => userPermissions?.includes(permission))
	);
};

export const isAllowedUserTypeToPerformActions = ({
	userTypes,
	userType
}: {
	userTypes: string[];
	userType: string;
}): boolean => {
	return userTypes?.includes(userType);
};

// Method to get user role keys
export const getUserRoleKeys = ({userRoles}: {userRoles: IRole[]}): string[] => {
	if (!userRoles) return [];

	return userRoles?.map((role) => role?.key || '') || [];
};

// Method to check if the user role is one of the required roles
export const hasRoles = ({requiredRoles, userRoles}: {requiredRoles: string[]; userRoles: IRole[]}): boolean => {
	const roles = getUserRoleKeys({userRoles});

	return requiredRoles.some((role) => roles.includes(role));
};

export const extractUserPermissionsKeys = ({permissions}: {permissions: IPermission[]}): string[] => {
	return permission({permissionsList: permissions});
};

export function getAllUserPermissionNames({roles}: {roles: IRole[]}): string[] {
	if (!Array.isArray(roles)) return [];

	const allPermissions = roles.flatMap(({permissions}) =>
		Array.isArray(permissions) ? permissions.map((permission) => permission.name) : []
	);

	return Array.from(new Set(allPermissions));
}
