import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {ADMIN_SETTINGS_PERMISSIONS} from '@settings/_lib/permissions/settings.permissions';
/**
 * Checks if the user is allowed to access audit log based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access audit log.
 */

export const isAllowedToAccessAdminAuditLogListPage = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;

	return hasPermissions({
		requiredPermissions:
			ADMIN_SETTINGS_PERMISSIONS.canViewAuditLogSettingsPage({user})
				.requiredPermissions || [],
		userPermissions: permissions
	});
};
