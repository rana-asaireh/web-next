import {IGuards} from '@auth/_lib/models/guard.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SYSTEM_USER_ROUTES} from '@system-admin/_lib/constants/routes.constants';
import {isAllowedToAccessSubscriptionExpirySettings} from '@system-admin/subscription-expiry/_guards/guard';

export const SYSTEM_ADMIN_GUARDS: IGuards = {
	[SYSTEM_USER_ROUTES.SUBSCRIPTION_EXPIRY]: (user: IUserFullData) =>
		isAllowedToAccessSubscriptionExpirySettings({user})
};
