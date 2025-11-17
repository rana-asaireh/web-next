import {SETTINGS_USERS_PERMISSIONS} from '@settings/_lib/permissions/settings.users.permissions';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access user list page based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access user list page.
 */

export const isAllowedToAccessUserList = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;
	const {isVisible, requiredPermissions} =
		SETTINGS_USERS_PERMISSIONS.canViewUsersListPage();

	return (
		isVisible ||
		hasPermissions({
			requiredPermissions: requiredPermissions ?? [],
			userPermissions: permissions
		})
	);
};
