import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_REMINDERS_PERMISSIONS} from '@settings/_lib/permissions/settings.reminders.permissions';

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
		const {isVisible} =
			SETTINGS_REMINDERS_PERMISSIONS.canViewRemindersSettings({user}) ||
			{};

		return !!isVisible;
	}

	return false;
};
