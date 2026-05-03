import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessTechnicalSupportPage} from '@locale/(protected)/system-admin/technical-support/_guard/guard';
import {SYSTEM_ADMIN_ROUTES} from '@system-admin/_lib/constants/routes.constants';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessCurrencyExchangePage} from '@locale/(protected)/system-admin/currency-rates/_guard/guard';
import {isAllowedToAccessScreenVisibilityPage} from '@system-admin/screen-visibility/_guard/guard';
import {isAllowedToAccessSubscriptionExpirySettings} from '@system-admin/subscription-expiry/_guards/guard';
import {isAllowedToAccessSystemLanguagesPage} from '@system-admin/languages/_guards/guard';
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
	[SYSTEM_ADMIN_ROUTES.SMS_SETTINGS]: (user: IUserFullData) => isAllowedToAccessSmsSettingsPage({user})
};
