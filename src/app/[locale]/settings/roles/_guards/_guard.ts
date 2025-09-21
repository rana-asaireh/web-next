// import {USER_PERMISSIONS} from '@/app/[locale]/(users)/_lib/constants/user-permissions.constant';
import {ROLES_PERMISSIONS} from '@settings/_lib/permissions/roles.permissions';
import {hasPermissions} from '@/app/[locale]/(users)/_lib/utils/user-permissions';
import {IUserData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access roles page based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access roles page.
 */

export const isAllowedToAccessRoles = ({user}: {user: IUserData}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;

	return hasPermissions({
		requiredPermissions:
			ROLES_PERMISSIONS.isViewUserRolesListPage().requiredPermissions ??
			[],
		userPermissions: permissions
	});
};

export const isAllowedToAccessCreateRolePage = ({
	user
}: {
	user: IUserData;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;

	return hasPermissions({
		requiredPermissions:
			ROLES_PERMISSIONS.isViewUserRolesCreatePage().requiredPermissions ??
			[],
		userPermissions: permissions
	});
};

export const isAllowedToAccessUpdateRolePage = ({
	user
}: {
	user: IUserData;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;

	return hasPermissions({
		requiredPermissions:
			ROLES_PERMISSIONS.isViewUserRolesUpdatePage().requiredPermissions ??
			[],
		userPermissions: permissions
	});
};
