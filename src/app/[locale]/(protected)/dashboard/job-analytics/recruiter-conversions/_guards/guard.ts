import {DASHBOARD_PERMISSIONS} from '@dashboard/_lib/permissions/dashboard.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access the Recruiter Conversions dashboard based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access the Recruiter Conversions page.
 */
export const isAllowedToAccessRecruiterConversionsPage = ({user}: {user?: IUserFullData}): boolean => {
	if (!user) return false;

	return !!DASHBOARD_PERMISSIONS.canViewDashboardRecruiterConversionsPage({
		user
	}).isVisible;
};
