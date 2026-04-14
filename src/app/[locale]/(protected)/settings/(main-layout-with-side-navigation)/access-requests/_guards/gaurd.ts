import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {ADMIN_SETTINGS_PERMISSIONS} from '@settings/_lib/permissions/settings.permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
/**
 * Checks if the user is allowed to access the admin access requests page.
 *
 * @param {Object} params
 * @param {IUserFullData} params.user - The user object containing full user data. (Required)
 * @param {IWebsiteSettings} [params.websiteSettings] - The website settings object (Optional)
 * @returns {boolean} True if the user can view the access request settings page, otherwise false.
 */

export const isAllowedToAccessAdminAccessRequests = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	return ADMIN_SETTINGS_PERMISSIONS.canViewAccessRequestSettingsPage({
		user,
		websiteSettings
	}).isVisible!;
};
