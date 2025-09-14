import {USER_TYPE} from '@users/_lib/models/user.enum';
import {Role} from '../models/user-data.interface';
import {permission} from '@auth/_lib/utils/permission';

// Method to check if the user has at least one of the required permissions
export const hasPermissions = ({
	requiredPermissions,
	userPermissions
}: {
	requiredPermissions: string[];
	userPermissions: string[] | null;
}): boolean => {
	if (!userPermissions) return false;

	return requiredPermissions?.some((permission) =>
		userPermissions?.includes(permission)
	);
};

// Method to check if the user role is one of the required roles
export const hasRoles = ({
	requiredRoles,
	userRoles
}: {
	requiredRoles: string[];
	userRoles: Role[];
}): boolean => {
	if (!userRoles) return false;
	const roles = userRoles?.map((role) => role?.key || '') || [];

	return requiredRoles.some((role) => roles.includes(role));
};

export const extractUserPermissionsKeys = ({
	permissions
}: {
	permissions: {key: string}[];
}): string[] => {
	return permission({permissionsList: permissions});
};

export const isValidUserType = ({type}: {type: string}): boolean => {
	return Object.values(USER_TYPE).includes(type as USER_TYPE);
};

export function getAllUserPermissionNames({roles}: {roles: Role[]}): string[] {
	if (!Array.isArray(roles)) return [];

	const allPermissions = roles.flatMap(({permissions}) =>
		Array.isArray(permissions)
			? permissions.map((permission) => permission.name)
			: []
	);

	return Array.from(new Set(allPermissions));
}
