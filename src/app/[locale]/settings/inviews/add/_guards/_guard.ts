import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_INVIEWS_PERMISSIONS} from '@settings/_lib/permissions/settings.inviews.permissions';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

/**
 * Checks if the user is allowed to access inviews add target profiles based on user permission.
 * @param {object} user - The user object.
 * @returns {boolean} - Returns true if the user is allowed to access inviews add target profiles.
 */

export const isAllowedToAccessInviewsAddTargetProfiles = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	const {permissions} = user;

	return hasPermissions({
		userPermissions: permissions,
		requiredPermissions:
			SETTINGS_INVIEWS_PERMISSIONS.canAddInviewTargetProfiles()
				.requiredPermissions as string[]
	});
};
