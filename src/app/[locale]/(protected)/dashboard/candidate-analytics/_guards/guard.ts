import {DASHBOARD_PERMISSIONS} from '@dashboard/_lib/permissions/dashboard.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

/**
 * Checks if the user is allowed to access the candidate analytics dashboard.
 * @param {object} user - The user details.
 * @returns {boolean} - Returns true if the user is allowed access.
 */

export const isAllowedToAccessDashboardCandidateAnalyticsPage = ({user}: {user?: IUserFullData}): boolean => {
	if (user) {
		const {permissions} = user;
		const {requiredPermissions, isVisible} =
			DASHBOARD_PERMISSIONS.canViewAdminDashboardCandidateAnalyticsPage({user}) || {};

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
