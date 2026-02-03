import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';
import {isAllowedToAccessCareerFairEvents} from '@career/_guards/guard';

export const CAREER_FAIR_EVENT_GUARDS: IGuards = {
	[CAREER_FAIR_EVENTS_ROUTES.CAREER_FAIR_EVENTS_LIST]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
		isAllowedToAccessCareerFairEvents({user, websiteSettings})
};
