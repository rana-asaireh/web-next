import {hasSuperAdminPermission} from '@users/_lib/utils/user-permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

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
		if (permissions?.length) {
			return hasSuperAdminPermission({userPermissions: permissions});
		}
	}

	return false;
};
