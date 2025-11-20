import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {ADMIN_SETTINGS_PERMISSIONS} from '@settings/_lib/permissions/settings.permissions';
/**
 * Checks if the user is allowed to access security audit log list page.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access.
 */

export const isAllowedToAccessSecurityAuditLogListPage = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (!user) return false;
	const {isVisible} =
		ADMIN_SETTINGS_PERMISSIONS.canViewAuditSecuritySettingsPage({
			user
		});

	return isVisible!;
};
