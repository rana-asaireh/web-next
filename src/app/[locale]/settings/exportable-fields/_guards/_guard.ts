import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {ADMIN_SETTINGS_PERMISSIONS} from '@settings/_lib/permissions/settings.permissions';

/**
 * Checks if the user is allowed to access exportable-fields based on user permission.
 * @param {object} user - The user object.
 * @returns {boolean} - Returns true if the user is allowed to access exportable-fields.
 */

export const isAllowedToAccessExportableFieldsSettings = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (user) {
		const {permissions} = user;

		return hasPermissions({
			requiredPermissions:
				ADMIN_SETTINGS_PERMISSIONS.canViewExportableFields()
					.requiredPermissions as string[],
			userPermissions: permissions
		});
	}

	return false;
};
