import {SETTINGS_ROUTES} from '@settings/_lib/constants/constants';
import {EMPLOYEE_PERMISSIONS_ROUTE_MAP} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {permission} from '@auth/_lib/utils/permission';
import {IRole} from '../models/user-data.interface';
import {IPermission} from '../models/permissions.interface';

// Method to check if the user has at least one of the required permissions
export const hasPermissions = ({
	requiredPermissions,
	userPermissions
}: {
	requiredPermissions: string[];
	userPermissions: string[] | null;
}): boolean => {
	if (!userPermissions) return false;

	return requiredPermissions?.every((permission) =>
		userPermissions?.includes(permission)
	);
};

// Method to check if the user role is one of the required roles
export const hasRoles = ({
	requiredRoles,
	userRoles
}: {
	requiredRoles: string[];
	userRoles: string[];
}): boolean => {
	if (!userRoles) return false;

	return requiredRoles.some((role) => userRoles.includes(role));
};

export const extractUserPermissionsKeys = ({
	permissions
}: {
	permissions: IPermission[];
}): string[] => {
	return permission({permissionsList: permissions});
};

export const getEmployeeDefaultRoute = ({
	permissions
}: {
	permissions?: string[];
}): string => {
	for (const permission in EMPLOYEE_PERMISSIONS_ROUTE_MAP) {
		if (permissions?.includes(permission)) {
			return EMPLOYEE_PERMISSIONS_ROUTE_MAP[permission];
		}
	}

	return SETTINGS_ROUTES.SECURITY;
};

export const isValidUserType = ({type}: {type: string}): boolean => {
	return Object.values(USER_TYPE).includes(type as USER_TYPE);
};

export function getAllUserPermissionNames({roles}: {roles: IRole[]}): string[] {
	if (!Array.isArray(roles)) return [];

	const allPermissions = roles.flatMap(({permissions}) =>
		Array.isArray(permissions)
			? permissions.map((permission) => permission.name)
			: []
	);

	return Array.from(new Set(allPermissions));
}
