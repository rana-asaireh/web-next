import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_SORTING_CRITERIA_PERMISSIONS} from '@settings/_lib/permissions/settings.sorting-criteria.permissions';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

/**
 * Checks if the user is allowed to sorting criteria based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to sorting criteria.
 */

export const isAllowedToAccessSortingCriteria = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;

	return hasPermissions({
		requiredPermissions:
			SETTINGS_SORTING_CRITERIA_PERMISSIONS.canViewSortingCriteriaSettingsPage()
				.requiredPermissions || [],
		userPermissions: permissions
	});
};
