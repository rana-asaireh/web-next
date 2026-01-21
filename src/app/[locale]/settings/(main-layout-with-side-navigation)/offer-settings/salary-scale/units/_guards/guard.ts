import {IUserData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';

/**
 * Checks if the user is allowed to access the Salary Scale Units page.
 *
 *  @param {Object} params
 *  @param {IUserFullData} params.user - The user object containing full user data. (Required)
 *  @returns {boolean} True if the user can view the Salary Scale Units settings page, otherwise false.
 */

export const isAllowedToAccessSalaryScaleUnits = ({user}: {user: IUserData}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;

	return hasPermissions({
		requiredPermissions: SETTINGS_OFFERS_PERMISSIONS.canViewSalaryScaleUnitsPage().requiredPermissions ?? [],
		userPermissions: permissions
	});
};
