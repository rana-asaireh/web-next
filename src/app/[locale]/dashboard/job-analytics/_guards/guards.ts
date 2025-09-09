import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';
import {DASHBOARD_PERMISSIONS} from '@dashboard/_lib/permissions/dashboard.permissions';

/**
 * Checks if the user is allowed to access dashboard based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access dashboard page.
 */

export const isAllowedToAccessDashboardJobAnalytics = ({
	user
}: {
	user?: IUserLightDataWithPermissions;
}): boolean => {
	if (user) {
		const {permissions} = user;

		return hasPermissions({
			userPermissions: permissions,
			requiredPermissions:
				DASHBOARD_PERMISSIONS.ADMIN_DASHBOARD_JOB_ANALYTICS
		});
	}

	return false;
};
