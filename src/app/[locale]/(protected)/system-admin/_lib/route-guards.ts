import {IGuards} from '@auth/_lib/models/guard.interface';
import {SYSTEM_ADMIN_ROUTES, SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES} from './constants/routes.constants';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessScreenVisibilityPage} from '@system-admin/(base-layout)/screen-visibility/_guard/guard';
import {isAllowedToAccessSubscriptionExpirySettings} from '@system-admin/(base-layout)/subscription-expiry/_guards/guard';
import {isAllowedToAccessDefaultValuesPage} from '@system-admin/(main-layout-with-side-navigation)/website-settings/default-values/_guard/guard';
import {isAllowedToAccessIntegrationPage} from '@system-admin/(main-layout-with-side-navigation)/website-settings/integration/_guard/guard';
import {isAllowedToAccessInterviewsPage} from '@system-admin/(main-layout-with-side-navigation)/website-settings/interviews/_guard/guard';
import {isAllowedToAccessJobSettingsPage} from '@system-admin/(main-layout-with-side-navigation)/website-settings/job-settings/_guard/guard';
import {isAllowedToAccessCompanyInfoPage} from '@system-admin/(main-layout-with-side-navigation)/website-settings/company-info/_guard/guard';

export const SYSTEM_ADMIN_GUARDS: IGuards = {
	[SYSTEM_ADMIN_ROUTES.SCREEN_VISIBILITY]: (user: IUserFullData) => isAllowedToAccessScreenVisibilityPage({user}),
	[SYSTEM_ADMIN_ROUTES.SUBSCRIPTION_EXPIRY]: (user: IUserFullData) =>
		isAllowedToAccessSubscriptionExpirySettings({user}),
	[SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES.DEFAULT_VALUES]: (user: IUserFullData) =>
		isAllowedToAccessDefaultValuesPage({user}),
	[SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES.COMPANY_INFO]: (user: IUserFullData) =>
		isAllowedToAccessCompanyInfoPage({user}),
	[SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES.INTEGRATION]: (user: IUserFullData) =>
		isAllowedToAccessIntegrationPage({user}),
	[SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES.INTERVIEWS]: (user: IUserFullData) => isAllowedToAccessInterviewsPage({user}),
	[SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES.JOB_SETTINGS]: (user: IUserFullData) =>
		isAllowedToAccessJobSettingsPage({user})
};
