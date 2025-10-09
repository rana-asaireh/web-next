import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserData} from '@users/_lib/models/user-data.interface';
import {VISA_MANAGEMENT_PERMISSIONS} from '@/app/[locale]/settings/_lib/permissions/settings.visa-management.permissions';

/**
 * Checks if the user is allowed to access visa management update page based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access visa management update page.
 */

export const isAllowedToAccessVisaManagementUpdate = ({
	user
}: {
	user: IUserData;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;

	return hasPermissions({
		requiredPermissions:
			VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementUpdate()
				.requiredPermissions ?? [],
		userPermissions: permissions
	});
};
