import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';
import {isAllowedToAccessCareerFairEvents} from '@career/_guards/guard';
import {isAllowedToAccessCareerFairEventsCreate} from '@career/create/_guard/guard';
import {isAllowedToAccessCareerFairEventsUpdate} from '@career/update/[id]/_guard/guard';
import {isAllowedToAccessCareerFairEventsDetails} from '@career/details/[id]/_guard/guard';

export const CAREER_FAIR_EVENT_GUARDS: IGuards = {
	[CAREER_FAIR_EVENTS_ROUTES.LIST]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
		isAllowedToAccessCareerFairEvents({user, websiteSettings}),
	[CAREER_FAIR_EVENTS_ROUTES.CREATE]: (user: IUserFullData) => isAllowedToAccessCareerFairEventsCreate({user}),
	[CAREER_FAIR_EVENTS_ROUTES.UPDATE]: (user: IUserFullData) => isAllowedToAccessCareerFairEventsUpdate({user}),
	[CAREER_FAIR_EVENTS_ROUTES.DETAILS]: (user: IUserFullData) => isAllowedToAccessCareerFairEventsDetails({user})
};
