import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessAdminDictionary} from '@settings/dictionary/_guards/_guard';
import {
	JOB_TEMPLATE_SETTINGS_ROUTES,
	LOOKUPS,
	OFFER_SETTINGS_ROUTES,
	SETTINGS_ROUTES
} from '@settings/_lib/constants/routes.constants';
import {isAllowedToAccessJobTemplatesSettings} from '@settings/job-templates/list/_guards/gaurd';
import {isAllowedToAccessEditJobTemplateSettings} from '@settings/job-templates/edit-job-template/[jobTemplateId]/_guards/guards';
import {isAllowedToAccessNewJobTemplateSettings} from '@settings/job-templates/add-job-template/_guards/gaurd';
import {isAllowedToAccessLocationsSettings} from '@settings/locations/list/_guards/gaurd';
import {isAllowedToAccessEditOfferLettersSettings} from '@settings/offer-letters/edit-offer-letter/[offerLetterId]/_guards/gaurd';
import {isAllowedToAccessOfferLettersSettings} from '@settings/offer-letters/list/_guards/gaurd';
import {isAllowedToAccessAddOfferLettersSettings} from '@settings/offer-letters/add-offer-letter/_guards/gaurd';
import {isAllowedToAccessPasswordAndSecurity} from '@settings/security/_guards/gaurd';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessVisaManagementList} from '@/app/[locale]/settings/visa-management/_guards/guard';
import {isAllowedToAccessVisaManagementCreate} from '@/app/[locale]/settings/visa-management/create/_guards/guard';
import {isAllowedToAccessVisaManagementUpdate} from '@/app/[locale]/settings/visa-management/update/[id]/_guards/guard';
import {VISA_MANAGEMENT_SETTINGS_ROUTES} from './constants/routes.constants';

export const SETTINGS_GUARDS: IGuards = {
	[SETTINGS_ROUTES.DICTIONARY_SETTINGS]: (user: IUserFullData) =>
		isAllowedToAccessAdminDictionary({user}),
	[JOB_TEMPLATE_SETTINGS_ROUTES.JOB_TEMPLATES]: (user: IUserFullData) =>
		isAllowedToAccessJobTemplatesSettings({user}),
	[JOB_TEMPLATE_SETTINGS_ROUTES.EDIT_JOB_TEMPLATE]: (user: IUserFullData) =>
		isAllowedToAccessEditJobTemplateSettings({user}),
	[JOB_TEMPLATE_SETTINGS_ROUTES.ADD_JOB_TEMPLATE]: (user: IUserFullData) =>
		isAllowedToAccessNewJobTemplateSettings({user}),
	[LOOKUPS.LOCATIONS]: (user: IUserFullData) =>
		isAllowedToAccessLocationsSettings({user}),
	'/settings/offer-letters/edit-offer-letter/[offerLetterId]': (
		user: IUserFullData
	) => isAllowedToAccessEditOfferLettersSettings({user}),
	[OFFER_SETTINGS_ROUTES.OFFER_LETTERS]: (user: IUserFullData) =>
		isAllowedToAccessOfferLettersSettings({user}),
	[OFFER_SETTINGS_ROUTES.ADD_OFFER_LETTER]: (user: IUserFullData) =>
		isAllowedToAccessAddOfferLettersSettings({user}),
	[SETTINGS_ROUTES.SECURITY]: (user: IUserFullData) =>
		isAllowedToAccessPasswordAndSecurity({user}),
	[VISA_MANAGEMENT_SETTINGS_ROUTES.VISA_MANAGEMENT]: (user: IUserFullData) =>
		isAllowedToAccessVisaManagementList({user}),
	[VISA_MANAGEMENT_SETTINGS_ROUTES.CREATE_VISA]: (user: IUserFullData) =>
		isAllowedToAccessVisaManagementCreate({user}),
	[VISA_MANAGEMENT_SETTINGS_ROUTES.UPDATE_VISA]: (user: IUserFullData) =>
		isAllowedToAccessVisaManagementUpdate({user})
};
