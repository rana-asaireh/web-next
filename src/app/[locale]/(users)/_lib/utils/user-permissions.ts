import {USER_TYPE} from '@/core/constants/general';
import {SETTINGS_ROUTES} from '@settings/_lib/constants/constants';
import {EMPLOYEE_PERMISSIONS_ROUTE_MAP} from '@users/_lib/constants/permissions';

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

export const extractUserPermissionsKeys = ({
	permissions
}: {
	permissions: {key: string}[];
}): string[] => {
	return permissions?.map(({key}) => key);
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
