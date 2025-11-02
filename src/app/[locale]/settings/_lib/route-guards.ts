import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessAdminDictionary} from '@settings/dictionary/_guards/_guard';
import {
	ADMIN_SETTINGS_ROUTES,
	DYNAMIC_DOCUMENTS_ROUTES,
	INVIEWS_SETTINGS_ROUTES,
	JOB_TEMPLATE_SETTINGS_ROUTES,
	LOOKUPS,
	OFFER_SETTINGS_ROUTES,
	SETTINGS_ROUTES,
	THEME_SETTINGS_ROUTES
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
import {isAllowedToAccessReminders} from '@settings/reminders/_guards/guard';
import {isAllowedToAccessDynamicDocumentsList} from '@settings/dynamic-documents/list/_guards/gaurd';
import {isAllowedToAccessCreateDynamicDocument} from '@settings/dynamic-documents/create/_guards/gaurd';
import {isAllowedToAccessUpdateDynamicDocument} from '@settings/dynamic-documents/update/_guards/gaurd';
import {isAllowedToAccessRoles} from '@settings/roles/_guards/guard';
import {isAllowedToAccessInviewsTargetProfiles} from '@settings/inviews/_guards/_guard';
import {isAllowedToAccessThemeSettings} from '../branding-theme/logo-and-theme/_guards/guard';
import {isAllowedToAccessInviewsAddTargetProfiles} from '../inviews/add/_guards/_guard';
import {isAllowedToAccessInviewsEditTargetProfiles} from '../inviews/edit/[targetProfileId]/_guards/_guard';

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
	[ADMIN_SETTINGS_ROUTES.REMINDERS]: (user: IUserFullData) =>
		isAllowedToAccessReminders({user}),
	[SETTINGS_ROUTES.USER_ROLES]: (user: IUserFullData) =>
		isAllowedToAccessRoles({user}),
	[THEME_SETTINGS_ROUTES.LOGO_AND_THEME]: (user: IUserFullData) =>
		isAllowedToAccessThemeSettings({user}),
	[ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_LIST]: (user: IUserFullData) =>
		isAllowedToAccessDynamicDocumentsList({user}),
	[ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_CREATE]: (user: IUserFullData) =>
		isAllowedToAccessCreateDynamicDocument({user}),
	[DYNAMIC_DOCUMENTS_ROUTES.DYNAMIC_DOCUMENTS_UPDATE]: (
		user: IUserFullData
	) => isAllowedToAccessUpdateDynamicDocument({user}),
	[ADMIN_SETTINGS_ROUTES.INVIEWS]: (user: IUserFullData) =>
		isAllowedToAccessInviewsTargetProfiles({user}),
	[INVIEWS_SETTINGS_ROUTES.ADD_INVIEWS_TARGET_PROFILE]: (
		user: IUserFullData
	) => isAllowedToAccessInviewsAddTargetProfiles({user}),
	[INVIEWS_SETTINGS_ROUTES.EDIT_INVIEWS_TARGET_PROFILE]: (
		user: IUserFullData
	) => isAllowedToAccessInviewsEditTargetProfiles({user})
};
