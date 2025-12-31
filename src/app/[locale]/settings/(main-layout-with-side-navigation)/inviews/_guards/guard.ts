import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {ADMIN_SETTINGS_PERMISSIONS} from '@settings/_lib/permissions/settings.permissions';

/**
 * Checks if the user is allowed to access inviews target profiles based on user permission.
 * @param {object} user - The user object.
 * @returns {boolean} - Returns true if the user is allowed to access inviews target profiles.
 */

export const isAllowedToAccessInviewsTargetProfiles = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	const {isVisible} = ADMIN_SETTINGS_PERMISSIONS.canViewInviewsSettingsPage({
		user,
		websiteSettings
	});

	return !!isVisible;
};
