import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

/**
 * Checks if the user is allowed to access reminder settings based on user details.
 *  @param {object} params - The parameters including user.
 *  @returns {boolean} - Returns true if the user is allowed to access reminder settings.
 */

export const isAllowedToAccessReminders = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (user) {
		const {permissions} = user;
		const {requiredPermissions} =
			SETTINGS_OFFERS_PERMISSIONS.canViewRemindersSettingsPage() || {};

		return (
			!!requiredPermissions &&
			hasPermissions({
				userPermissions: permissions,
				requiredPermissions
			})
		);
	}

	return false;
};
