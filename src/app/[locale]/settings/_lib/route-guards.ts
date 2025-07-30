import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isAllowedToAccessAdminDictionary} from '@settings/dictionary/_guards/_guard';
import {
	EMPLOYEES_SETTINGS_ROUTES,
	JOB_TEMPLATE_SETTINGS_ROUTES,
	LOOKUPS,
	OFFER_SETTINGS_ROUTES,
	SETTINGS_ROUTES
} from '@settings/_lib/constants/constants';
import {isAllowedToAccessEmployeesSettings} from '@settings/employees/_guards/gaurd';
import {isAllowedToAccessAddNewEmployee} from '@settings/employees/add-employee/_guards/guard';
import {isAllowedToAccessJobTemplatesSettings} from '@settings/job-templates/list/_guards/gaurd';
import {isAllowedToAccessEditJobTemplateSettings} from '@settings/job-templates/edit-job-template/[jobTemplateId]/_guards/guards';
import {isAllowedToAccessNewJobTemplateSettings} from '@settings/job-templates/add-job-template/_guards/gaurd';
import {isAllowedToAccessLocationsSettings} from '@settings/locations/list/_guards/gaurd';
import {isAllowedToAccessEditOfferLettersSettings} from '@settings/offer-letters/edit-offer-letter/[offerLetterId]/_guards/gaurd';
import {isAllowedToAccessOfferLettersSettings} from '@settings/offer-letters/list/_guards/gaurd';
import {isAllowedToAccessAddOfferLettersSettings} from '@settings/offer-letters/add-offer-letter/_guards/gaurd';
import {isAllowedToAccessPasswordAndSecurity} from '@settings/security/_guards/gaurd';
import {IGuards} from '@auth/_lib/models/guard.interface';

export const SETTINGS_GUARDS: IGuards = {
	[SETTINGS_ROUTES.DICTIONARY_SETTINGS]: (user: IUserLoginData) =>
		isAllowedToAccessAdminDictionary({user}),
	[EMPLOYEES_SETTINGS_ROUTES.EMPLOYEES]: (user: IUserLoginData) =>
		isAllowedToAccessEmployeesSettings({user}),
	[EMPLOYEES_SETTINGS_ROUTES.NEW_EMPLOYEE]: (user: IUserLoginData) =>
		isAllowedToAccessAddNewEmployee({user}),
	[JOB_TEMPLATE_SETTINGS_ROUTES.JOB_TEMPLATES]: (user: IUserLoginData) =>
		isAllowedToAccessJobTemplatesSettings({user}),
	[JOB_TEMPLATE_SETTINGS_ROUTES.EDIT_JOB_TEMPLATE]: (user: IUserLoginData) =>
		isAllowedToAccessEditJobTemplateSettings({user}),
	[JOB_TEMPLATE_SETTINGS_ROUTES.ADD_JOB_TEMPLATE]: (user: IUserLoginData) =>
		isAllowedToAccessNewJobTemplateSettings({user}),
	[LOOKUPS.LOCATIONS]: (user: IUserLoginData) =>
		isAllowedToAccessLocationsSettings({user}),
	'/settings/offer-letters/edit-offer-letter/[offerLetterId]': (
		user: IUserLoginData
	) => isAllowedToAccessEditOfferLettersSettings({user}),
	[OFFER_SETTINGS_ROUTES.OFFER_LETTERS]: (user: IUserLoginData) =>
		isAllowedToAccessOfferLettersSettings({user}),
	[OFFER_SETTINGS_ROUTES.ADD_OFFER_LETTER]: (user: IUserLoginData) =>
		isAllowedToAccessAddOfferLettersSettings({user}),
	[SETTINGS_ROUTES.SECURITY]: (user: IUserLoginData) =>
		isAllowedToAccessPasswordAndSecurity({user})
	// [SETTINGS_ROUTES.NOTIFICATION_SETTINGS]: (user: IUserLoginData) =>
	// 	isAllowedToAccessNotificationSettings({user}),
};
