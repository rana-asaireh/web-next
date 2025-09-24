import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {DASHBOARD_PERMISSIONS} from '@dashboard/_lib/permissions/dashboard.permissions';

/**
 * Checks if the user is allowed to access candidate analytics dashboard based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access candidate analytics dashboard.
 */

export const isAllowedToAccessDashboardCandidateAnalytics = ({
	user
}: {
	user?: IUserFullData;
}): boolean => {
	if (user) {
		const {permissions} = user;
		const {requiredPermissions, isVisible} =
			DASHBOARD_PERMISSIONS.canViewAdminDashboardCandidateAnalyticsPage({
				user
			}) || {};

		return (
			isVisible ||
			(!!requiredPermissions &&
				hasPermissions({
					userPermissions: permissions,
					requiredPermissions
				}))
		);
	}

	return false;
};
