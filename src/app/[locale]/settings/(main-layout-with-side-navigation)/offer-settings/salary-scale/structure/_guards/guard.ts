import {IUserData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';

/**
 * Checks if the user is allowed to access the Salary Range page.
 *
 *  @param {Object} params
 *  @param {IUserFullData} params.user - The user object containing full user data. (Required)
 *  @returns {boolean} True if the user can view the Salary Range settings page, otherwise false.
 */

export const isAllowedToAccessSalaryScaleStructure = ({user}: {user: IUserData}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;

	return hasPermissions({
		requiredPermissions: SETTINGS_OFFERS_PERMISSIONS.canViewSalaryScaleStructurePage().requiredPermissions ?? [],
		userPermissions: permissions
	});

	return true;
};
