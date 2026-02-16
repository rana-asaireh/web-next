import {IUserFullData} from '@users/_lib/models/user-data.interface';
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
	const {isVisible} = CAREER_FAIR_EVENTS_PERMISSIONS.canViewCareerFairEventsPage({
		user,
		websiteSettings
	});

	return !!isVisible;
};
