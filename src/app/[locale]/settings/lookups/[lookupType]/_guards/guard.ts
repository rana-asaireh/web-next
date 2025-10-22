import {hasSuperAdminPermission} from '@users/_lib/utils/user-permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access LookupsSettings page based on path and user details.
 * @param {object} user - logged in user.
 * @returns {boolean} - Returns true if the user is allowed to access LookupsSettings.
 */

export const isAllowedToAccessLookupsSettings = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (user) {
		const {permissions} = user;

		return hasSuperAdminPermission({userPermissions: permissions});
	}

	return false;
};
