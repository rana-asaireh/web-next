import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {AGENCY_ROUTES} from './constants/routes.constants';
import {isAllowedToAccessAgencyList} from '../(base-layout)/list/_guards/guard';

export const AGENCY_GUARDS: IGuards = {
	[AGENCY_ROUTES.AGENCY_LIST]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
		isAllowedToAccessAgencyList({user, websiteSettings})
};
