import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {CAREER_FAIR_EVENTS_PERMISSIONS} from '@career/_lib/permissions/career-fair-events.permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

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
