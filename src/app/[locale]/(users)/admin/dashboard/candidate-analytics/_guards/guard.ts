import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import {DASHBOARD_PERMISSIONS} from '@dashboard/_lib/permissions/dashboard.permissions';
import {
	isSiteEmployer,
	isSiteManager,
	isSuperAdmin
} from '@users/_lib/utils/user-type';

/**
 * Checks if the user is allowed to access candidate analytics dashboard based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access candidate analytics dashboard.
 */

export const isAllowedToAccessDashboardCandidateAnalytics = ({
	user
}: {
	user?: IUserLoginData;
}): boolean => {
	if (user) {
		const {permissions} = user;

		return (
			isSuperAdmin({userPermissions: permissions}) ||
			isSiteManager({
				user,
				userPermissions: permissions
			}) ||
			isSiteEmployer({
				user,
				userPermissions: permissions
			}) ||
			hasPermissions({
				userPermissions: permissions,
				requiredPermissions:
					DASHBOARD_PERMISSIONS.VIEW_ADMIN_DASHBOARD_CANDIDATE_ANALYTICS_PAGE
			})
		);
	}

	return false;
};
