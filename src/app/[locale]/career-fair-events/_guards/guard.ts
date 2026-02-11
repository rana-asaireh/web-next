import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {CAREER_FAIR_EVENTS_PERMISSIONS} from '@career/_lib/permissions/career-fair-events.permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

/**
 * Checks if the user is allowed to access career fair events list page based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access career fair events list page.
 */
export const isAllowedToAccessCareerFairEvents = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	const {permissions} = user;
	if (!user || !permissions) return false;
	const {requiredPermissions = []} = CAREER_FAIR_EVENTS_PERMISSIONS.canViewCareerFairEventsPage({
		user,
		websiteSettings
	});

	return hasPermissions({
		requiredPermissions,
		userPermissions: permissions
	});
};
