import {ACCOUNT_SETTINGS_PERMISSIONS} from '@users/_lib/permissions/account-settings.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access the update employer profile page.
 *
 * @param {object} params - The parameters object.
 * @param {IUserFullData} params.user - The user data.
 * @returns {boolean} - Returns true if the user is allowed to update employer profile.
 */
export const isAllowedToAccessUpdateEmployerProfile = ({user}: {user: IUserFullData}): boolean => {
	const {isVisible} = ACCOUNT_SETTINGS_PERMISSIONS.canViewUpdateEmployerProfile({user}) || {};

	return !!isVisible;
};
