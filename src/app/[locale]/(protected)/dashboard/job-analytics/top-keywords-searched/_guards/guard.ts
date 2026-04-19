import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessDashboardJobAnalytics} from '@dashboard/job-analytics/_guards/guards';

/**
 * Checks if the user is allowed to access dashboard based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access TopKeywordsSearch page.
 */
export const isAllowedToAccessTopKeywordsSearch = ({user}: {user: IUserFullData}): boolean => {
	// Proxies the parent Job Analytics permission structure until more granular permissions are defined
	return isAllowedToAccessDashboardJobAnalytics({user});
};
