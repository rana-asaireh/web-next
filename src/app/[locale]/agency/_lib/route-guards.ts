import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {AGENCY_ROUTES} from './constants/routes.constants';
import {isAllowedToAccessAgencyList} from '@agency/list/_guards/guard';
import {isAllowedToAccessAgencyDetails} from '@agency/agency-details/[agencyId]/_guards/guard';
import {isAllowedToAccessAgencyAdminDetails} from '@agency/details/[agencyId]/_guards/guard';

export const AGENCY_GUARDS: IGuards = {
	[AGENCY_ROUTES.AGENCY_LIST]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
		isAllowedToAccessAgencyList({user, websiteSettings}),
	[AGENCY_ROUTES.AGENCY_DETAILS]: (user: IUserFullData) => isAllowedToAccessAgencyDetails({user}),
	[AGENCY_ROUTES.AGENCY_ADMIN_DETAILS]: (user: IUserFullData) => isAllowedToAccessAgencyAdminDetails({user}),
	[AGENCY_ROUTES.AGENCY_EMPLOYEES]: (user: IUserFullData) => isAllowedToAccessAgencyDetails({user}),
	[AGENCY_ROUTES.AGENCY_ADMIN_EMPLOYEES]: (user: IUserFullData) => isAllowedToAccessAgencyAdminDetails({user})
};
