import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {SETTINGS_ORGANIZATIONS_PERMISSIONS} from '@settings/_lib/permissions/settings.organizations.permissions';

/**
 * Checks if the user is allowed to access Organization Structure settings page based on path and user details.
 * @param {object} user - logged in user.
 * @returns {boolean} - Returns true if the user is allowed to access Organization Structure settings.
 */

export const isAllowedToAccessOrganizationStructureSettings = ({user}: {user: IUserFullData}): boolean => {
	if (user) {
		const {permissions} = user;
		const requiredPermissions =
			SETTINGS_ORGANIZATIONS_PERMISSIONS.canViewOrganizationSettingsPage().requiredPermissions || [];

		return hasPermissions({
			requiredPermissions,
			userPermissions: permissions
		});
	}

	return false;
};
