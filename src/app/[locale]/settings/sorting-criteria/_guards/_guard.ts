import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_SORTING_CRITERIA_PERMISSIONS} from '@settings/_lib/permissions/settings.sorting.criteria.permissions';

/**
 * Checks if the user is allowed to access dictionary based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access dictionary.
 */

//TODO:: to implement guard depending on the user later
export const isAllowedToAccessSortingCriteria = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (user) {
		const {isVisible} =
			SETTINGS_SORTING_CRITERIA_PERMISSIONS.canViewSortingCriteriaSettingsPage(
				{user}
			) || {};

		return !!isVisible;
	}

	return false;
};
