import {IGuards} from '@auth/_lib/models/guard.interface';
import {SYSTEM_ADMIN_CUSTOMIZATION_ROUTES, SYSTEM_ADMIN_ROUTES} from './constants/routes.constants';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessScreenVisibilityPage} from '@system-admin/(base-layout)/screen-visibility/_guard/guard';
import {isAllowedToAccessSubscriptionExpirySettings} from '@system-admin/(base-layout)/subscription-expiry/_guards/guard';
import {isAllowedToAccessJobCustomizationSuggestJobPage} from '@system-admin/(main-layout-with-side-navigation)/(customization)/job-customization/suggest-job/_guard/guard';
import {isAllowedToAccessJobCustomizationAddJobPage} from '@system-admin/(main-layout-with-side-navigation)/(customization)/job-customization/add-job/_guard/guard';
import {isAllowedToAccessTechnicalSupportPage} from '@system-admin/(base-layout)/technical-support/_guard/guard';
import {isAllowedToAccessCurrencyExchangePage} from '@system-admin/(base-layout)/currency-rates/_guard/guard';
import {isAllowedToAccessSystemLanguagesPage} from '@system-admin/(base-layout)/languages/_guards/guard';

export const SYSTEM_ADMIN_GUARDS: IGuards = {
	[SYSTEM_ADMIN_ROUTES.LANGUAGES]: (user: IUserFullData) => isAllowedToAccessSystemLanguagesPage({user}),
	[SYSTEM_ADMIN_ROUTES.TECHNICAL_SUPPORT]: (user: IUserFullData) => isAllowedToAccessTechnicalSupportPage({user}),
	[SYSTEM_ADMIN_ROUTES.SCREEN_VISIBILITY]: (user: IUserFullData) => isAllowedToAccessScreenVisibilityPage({user}),
	[SYSTEM_ADMIN_ROUTES.CURRENCY_RATES]: (user: IUserFullData) => isAllowedToAccessCurrencyExchangePage({user}),
	[SYSTEM_ADMIN_ROUTES.SUBSCRIPTION_EXPIRY]: (user: IUserFullData) =>
		isAllowedToAccessSubscriptionExpirySettings({user}),
	[SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.ADD_JOB]: (user: IUserFullData) =>
		isAllowedToAccessJobCustomizationAddJobPage({user}),
	[SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.SUGGEST_JOB]: (user: IUserFullData) =>
		isAllowedToAccessJobCustomizationSuggestJobPage({user})
};
