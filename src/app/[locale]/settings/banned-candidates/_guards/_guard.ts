import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {ADMIN_SETTINGS_PERMISSIONS} from '@settings/_lib/permissions/settings.permissions';

/**
 * Checks if the user is allowed to access the banned candidates page.
 *
 *  @param {Object} params
 *  @param {IUserFullData} params.user - The user object containing full user data. (Required)
 *  @returns {boolean} True if the user can view the banned candidates settings page, otherwise false.
 */

export const isAllowedToAccessBannedCandidates = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	const {isVisible} =
		ADMIN_SETTINGS_PERMISSIONS.canViewBannedCandidatesSettingsPage({
			user,
			websiteSettings
		});

	return !!isVisible;
};
