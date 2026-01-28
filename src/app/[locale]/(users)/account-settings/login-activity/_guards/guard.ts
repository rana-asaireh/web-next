import {ACCOUNT_SETTINGS_PERMISSIONS} from '@users/_lib/permissions/account-settings.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access the login activity page.
 *
 * @param {object} params - The parameters object.
 * @param {IUserFullData} params._user - The user data.
 * @returns {boolean} - Returns true if the user is allowed to access login activity.
 */
export const isAllowedToAccessLoginActivity = ({_user}: {_user: IUserFullData}): boolean => {
	const {isVisible} = ACCOUNT_SETTINGS_PERMISSIONS.canViewLoginActivity({_user}) || {};

	return !!isVisible;
};
