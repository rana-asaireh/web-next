import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {DASHBOARD_PERMISSIONS} from '@dashboard/_lib/permissions/dashboard.permissions';
import {
	isSiteEmployer,
	isSiteManager,
	isSuperAdmin
} from '@users/_lib/utils/user-type';

/**
 * Checks if the user is allowed to access to job requisitions dashboard based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access job requisitions dashboard.
 */

export const isAllowedToAccessDashboardJobRequisitions = ({
	user
}: {
	user?: IUserFullData;
}): boolean => {
	if (user) {
		const {permissions} = user;
		const {requiredPermissions} =
			DASHBOARD_PERMISSIONS.canViewAdminDashboardJobRequisitionsPage() ||
			{};

		return (
			isSuperAdmin({userPermissions: permissions}) ||
			isSiteManager({
				user
			}) ||
			isSiteEmployer({
				user
			}) ||
			(!!requiredPermissions &&
				hasPermissions({
					userPermissions: permissions,
					requiredPermissions
				}))
		);
	}

	return false;
};
