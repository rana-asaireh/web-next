import {isAllowedToAccessDashboardJobAnalytics} from '@dashboard/job-analytics/_guards/guards';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access the Recruiter Conversions Dashboard route.
 * Currently proxies the parent Job Analytics permission.
 *
 * @param user - The complete user data profile.
 */
export const isAllowedToAccessRecruiterConversions = ({user}: {user?: IUserFullData}): boolean => {
	return isAllowedToAccessDashboardJobAnalytics({user});
};
