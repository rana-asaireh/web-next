import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_LOOKUPS_PERMISSIONS} from '@settings/_lib/permissions/settings.lookups.permissions';

/**
 * Checks if the user is allowed to access LookupsSettings page based on path and user details.
 * @param {object} user - logged in user.
 * @returns {boolean} - Returns true if the user is allowed to access LookupsSettings.
 */

export const isAllowedToAccessLookupsSettings = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (user) {
		return !!SETTINGS_LOOKUPS_PERMISSIONS.canViewLookupsValuesPage({
			user
		}).isVisible;
	}

	return false;
};
