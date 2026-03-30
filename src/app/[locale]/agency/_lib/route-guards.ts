import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {AGENCY_ROUTES} from './constants/routes.constants';
import {isAllowedToAccessAgencyList} from '@agency/list/_guards/guard';
import {isAllowedToAccessAgencyDetails} from '@agency/agency-details/[agencyId]/_guards/guard';

export const AGENCY_GUARDS: IGuards = {
	[AGENCY_ROUTES.AGENCY_LIST]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
		isAllowedToAccessAgencyList({user, websiteSettings}),
	[AGENCY_ROUTES.AGENCY_DETAILS]: (user: IUserFullData) => isAllowedToAccessAgencyDetails({user}),
	[AGENCY_ROUTES.AGENCY_PENDING_APPLICATIONS]: (user: IUserFullData) => isAllowedToAccessAgencyDetails({user}),
	[AGENCY_ROUTES.AGENCY_COMPLETED_APPLICATIONS]: (user: IUserFullData) => isAllowedToAccessAgencyDetails({user})
};
