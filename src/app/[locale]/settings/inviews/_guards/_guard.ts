import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_INVIEWS_PERMISSIONS} from '@settings/_lib/permissions/settings.inviews.permissions';

/**
 * Checks if the user is allowed to access inviews target profiles based on user permission.
 * @param {object} user - The user object.
 * @returns {boolean} - Returns true if the user is allowed to access inviews target profiles.
 */

export const isAllowedToAccessInviewsTargetProfiles = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (user) {
		const {permissions} = user;

		return hasPermissions({
			requiredPermissions:
				SETTINGS_INVIEWS_PERMISSIONS.canViewInviewTargetProfiles()
					.requiredPermissions as string[],
			userPermissions: permissions
		});
	}

	return false;
};
