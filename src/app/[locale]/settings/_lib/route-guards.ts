import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessAdminDictionary} from '@settings/dictionary/_guards/_guard';
import {
	JOB_TEMPLATE_SETTINGS_ROUTES,
	LOOKUPS,
	OFFER_SETTINGS_ROUTES,
	SETTINGS_ROUTES,
	THEME_SETTINGS_ROUTES
} from '@settings/_lib/constants/constants';
import {isAllowedToAccessJobTemplatesSettings} from '@settings/job-templates/list/_guards/gaurd';
import {isAllowedToAccessEditJobTemplateSettings} from '@settings/job-templates/edit-job-template/[jobTemplateId]/_guards/guards';
import {isAllowedToAccessNewJobTemplateSettings} from '@settings/job-templates/add-job-template/_guards/gaurd';
import {isAllowedToAccessLocationsSettings} from '@settings/locations/list/_guards/gaurd';
import {isAllowedToAccessEditOfferLettersSettings} from '@settings/offer-letters/edit-offer-letter/[offerLetterId]/_guards/gaurd';
import {isAllowedToAccessOfferLettersSettings} from '@settings/offer-letters/list/_guards/gaurd';
import {isAllowedToAccessAddOfferLettersSettings} from '@settings/offer-letters/add-offer-letter/_guards/gaurd';
import {isAllowedToAccessPasswordAndSecurity} from '@settings/security/_guards/gaurd';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessThemeSettings} from './guards/theme-settings.guard';

export const SETTINGS_GUARDS: IGuards = {
	[SETTINGS_ROUTES.DICTIONARY_SETTINGS]: (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessAdminDictionary({user}),
	[JOB_TEMPLATE_SETTINGS_ROUTES.JOB_TEMPLATES]: (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessJobTemplatesSettings({user}),
	[JOB_TEMPLATE_SETTINGS_ROUTES.EDIT_JOB_TEMPLATE]: (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessEditJobTemplateSettings({user}),
	[JOB_TEMPLATE_SETTINGS_ROUTES.ADD_JOB_TEMPLATE]: (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessNewJobTemplateSettings({user}),
	[LOOKUPS.LOCATIONS]: (user: IUserLightDataWithPermissions) =>
		isAllowedToAccessLocationsSettings({user}),
	'/settings/offer-letters/edit-offer-letter/[offerLetterId]': (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessEditOfferLettersSettings({user}),
	[OFFER_SETTINGS_ROUTES.OFFER_LETTERS]: (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessOfferLettersSettings({user}),
	[OFFER_SETTINGS_ROUTES.ADD_OFFER_LETTER]: (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessAddOfferLettersSettings({user}),
	[SETTINGS_ROUTES.SECURITY]: (user: IUserLightDataWithPermissions) =>
		isAllowedToAccessPasswordAndSecurity({user}),
	// [SETTINGS_ROUTES.NOTIFICATION_SETTINGS]: (user: IUserLightDataWithPermissions) =>
	// 	isAllowedToAccessNotificationSettings({user}),
	[THEME_SETTINGS_ROUTES.LOGO_AND_THEME]: (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessThemeSettings({user})
};
