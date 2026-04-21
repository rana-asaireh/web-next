import {IGuards} from '@auth/_lib/models/guard.interface';
import {SYSTEM_ADMIN_CUSTOMIZATION_ROUTES, SYSTEM_ADMIN_ROUTES} from './constants/routes.constants';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessScreenVisibilityPage} from '@system-admin/(base-layout)/screen-visibility/_guard/guard';
import {isAllowedToAccessSubscriptionExpirySettings} from '@system-admin/(base-layout)/subscription-expiry/_guards/guard';
import {isAllowedToAccessCvCustomizationPage} from '@system-admin/(main-layout-with-side-navigation)/(customization)/cv-customization/_guard/guard';

export const SYSTEM_ADMIN_GUARDS: IGuards = {
	[SYSTEM_ADMIN_ROUTES.SCREEN_VISIBILITY]: (user: IUserFullData) => isAllowedToAccessScreenVisibilityPage({user}),
	[SYSTEM_ADMIN_ROUTES.SUBSCRIPTION_EXPIRY]: (user: IUserFullData) =>
		isAllowedToAccessSubscriptionExpirySettings({user}),
	[SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.CV_CUSTOMIZATION]: (user: IUserFullData) =>
		isAllowedToAccessCvCustomizationPage({user})
};
