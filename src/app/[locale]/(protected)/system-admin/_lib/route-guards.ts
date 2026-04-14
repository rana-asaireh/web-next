import {IGuards} from '@auth/_lib/models/guard.interface';
import {SYSTEM_ADMIN_ROUTES} from '@system-admin/_lib/constants/routes.constants';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessScreenVisibilityPage} from '@system-admin/screen-visibility/_guard/guard';
import {isAllowedToAccessSubscriptionExpirySettings} from '@system-admin/subscription-expiry/_guards/guard';
import {isAllowedToAccessSmsSettingsPage} from '@locale/(protected)/system-admin/sms-settings/_guard/guard';

export const SYSTEM_ADMIN_GUARDS: IGuards = {
	[SYSTEM_ADMIN_ROUTES.SCREEN_VISIBILITY]: (user: IUserFullData) => isAllowedToAccessScreenVisibilityPage({user}),
	[SYSTEM_ADMIN_ROUTES.SUBSCRIPTION_EXPIRY]: (user: IUserFullData) =>
		isAllowedToAccessSubscriptionExpirySettings({user}),
	[SYSTEM_ADMIN_ROUTES.SMS_SETTINGS]: (user: IUserFullData) => isAllowedToAccessSmsSettingsPage({user})
};
