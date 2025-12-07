import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {GRANTED_USERS_PERMISSIONS} from '@settings/_lib/permissions/settings.granted-users.permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

/**
 * Checks if the user is allowed to access granted users settings page based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access granted users settings page.
 */

export const isAllowedToAccessGrantedUsersSettingsPage = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;
	const {requiredPermissions, isVisible} =
		GRANTED_USERS_PERMISSIONS.canViewGrantedUsersSettingsPage({
			websiteSettings
		});

	return (
		!!isVisible &&
		hasPermissions({
			requiredPermissions: requiredPermissions ?? [],
			userPermissions: permissions
		})
	);
};
