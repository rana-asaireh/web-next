import {DASHBOARD_PERMISSIONS} from '@dashboard/_lib/permissions/dashboard.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

/**
 * Checks if the user is allowed to access job analytics dashboard based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access job analytics dashboard.
 */

export const isAllowedToAccessDashboardJobAnalytics = ({
	user,
	websiteSettings
}: {
	user?: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	if (user) {
		return !!DASHBOARD_PERMISSIONS.canViewAdminDashboardJobAnalyticsPage({
			user,
			websiteSettings
		}).isVisible;
	}

	return false;
};
