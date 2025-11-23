import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {GRANTED_USERS_PERMISSIONS} from '@settings/_lib/permissions/settings.granted-users.permissions';

/**
 * Checks if the user is allowed to access granted users settings page based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access granted users settings page.
 */

export const isAllowedToAccessGrantedUsersSettingsPage = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;
	const {requiredPermissions} =
		GRANTED_USERS_PERMISSIONS.canViewGrantedUsersSettingsPage();

	return hasPermissions({
		requiredPermissions: requiredPermissions ?? [],
		userPermissions: permissions
	});
};
