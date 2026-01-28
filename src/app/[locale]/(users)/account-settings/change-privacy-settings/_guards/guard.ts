import {ACCOUNT_SETTINGS_PERMISSIONS} from '@users/_lib/permissions/account-settings.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access the privacy settings page.
 *
 * @param {object} params - The parameters object.
 * @param {IUserFullData} params.user - The user data.
 * @returns {boolean} - Returns true if the user is allowed to access privacy settings.
 */
export const isAllowedToAccessPrivacySettings = ({user}: {user: IUserFullData}): boolean => {
	const {isVisible} = ACCOUNT_SETTINGS_PERMISSIONS.canViewChangePrivacySettings({user}) || {};

	return !!isVisible;
};
