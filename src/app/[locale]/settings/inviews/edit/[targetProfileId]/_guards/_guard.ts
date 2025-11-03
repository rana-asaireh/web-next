import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {SETTINGS_INVIEWS_PERMISSIONS} from '@settings/_lib/permissions/settings.inviews.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access inviews edit target profiles based on user permission.
 * @param {object} user - The user object.
 * @returns {boolean} - Returns true if the user is allowed to access inviews edit target profiles.
 */

export const isAllowedToAccessInviewsEditTargetProfiles = ({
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
