import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserData} from '@users/_lib/models/user-data.interface';
import {AUDIT_LOG_PERMISSIONS} from '@settings/_lib/permissions/settings.audit-log.permissions';
/**
 * Checks if the user is allowed to access audit log based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access audit log.
 */

export const isAllowedToAccessAdminAuditLogListPage = ({
	user
}: {
	user: IUserData;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;

	return hasPermissions({
		requiredPermissions:
			AUDIT_LOG_PERMISSIONS.canViewAuditLogListPage()
				.requiredPermissions || [],
		userPermissions: permissions
	});
};
