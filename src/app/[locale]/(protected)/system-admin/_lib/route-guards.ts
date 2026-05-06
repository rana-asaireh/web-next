import {IGuards} from '@auth/_lib/models/guard.interface';
import {SYSTEM_ADMIN_CUSTOMIZATION_ROUTES, SYSTEM_ADMIN_ROUTES} from '@system-admin/_lib/constants/routes.constants';
import {isAllowedToAccessFilterCustomizationAllJobPage} from '@system-admin/(main-layout-with-side-navigation)/(customization)/filter-customization/all-job/_guard/guard';
import {isAllowedToAccessFilterCustomizationMyJobPage} from '@system-admin/(main-layout-with-side-navigation)/(customization)/filter-customization/my-job/_guard/guard';
import {isAllowedToAccessTechnicalSupportPage} from '@system-admin/(base-layout)/technical-support/_guard/guard';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessCurrencyExchangePage} from '@system-admin/(base-layout)/currency-rates/_guard/guard';
import {isAllowedToAccessScreenVisibilityPage} from '@system-admin/(base-layout)/screen-visibility/_guard/guard';
import {isAllowedToAccessSubscriptionExpirySettings} from '@system-admin/(base-layout)/subscription-expiry/_guards/guard';
import {isAllowedToAccessSystemLanguagesPage} from '@system-admin/(base-layout)/languages/_guards/guard';
import {isAllowedToAccessSmsSettingsPage} from '@locale/(protected)/system-admin/sms-settings/_guard/guard';
import {isAllowedToAccessEmailLogPage} from '@system-admin/email-log/_guard/guard';

export const SYSTEM_ADMIN_GUARDS: IGuards = {
	[SYSTEM_ADMIN_ROUTES.LANGUAGES]: (user: IUserFullData) => isAllowedToAccessSystemLanguagesPage({user}),
	[SYSTEM_ADMIN_ROUTES.TECHNICAL_SUPPORT]: (user: IUserFullData) => isAllowedToAccessTechnicalSupportPage({user}),
	[SYSTEM_ADMIN_ROUTES.SCREEN_VISIBILITY]: (user: IUserFullData) => isAllowedToAccessScreenVisibilityPage({user}),
	[SYSTEM_ADMIN_ROUTES.CURRENCY_RATES]: (user: IUserFullData) => isAllowedToAccessCurrencyExchangePage({user}),
	[SYSTEM_ADMIN_ROUTES.SUBSCRIPTION_EXPIRY]: (user: IUserFullData) =>
		isAllowedToAccessSubscriptionExpirySettings({user}),
	[SYSTEM_ADMIN_ROUTES.EMAIL_LOG]: (user: IUserFullData) => isAllowedToAccessEmailLogPage({user}),
	[SYSTEM_ADMIN_ROUTES.SMS_SETTINGS]: (user: IUserFullData) => isAllowedToAccessSmsSettingsPage({user}),
	[SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.ALL_JOB]: (user: IUserFullData) =>
		isAllowedToAccessFilterCustomizationAllJobPage({user}),
	[SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.MY_JOB]: (user: IUserFullData) =>
		isAllowedToAccessFilterCustomizationMyJobPage({user})
};
