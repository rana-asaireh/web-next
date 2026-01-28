// import {ACCOUNT_SETTINGS_ROUTES} from '@users/_lib/constants/routes.constants';
// import {ITranslateFunction} from '@bloovo/web-core/models';
// import {IUserFullData} from '@users/_lib/models/user-data.interface';
// import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
// import {isSiteEmployer, isJobSeeker, isAdmin} from '@users/_lib/utils/user-type';

// export type AccountSettingsTab = {
// 	value: string;
// 	label: string;
// 	showCondition: boolean;
// 	path: string;
// };

// export function getAccountSettingsTabs(
// 	t: ITranslateFunction,
// 	user?: IUserFullData,
// 	websiteSettings?: IWebsiteSettings,
// 	locale?: string
// ): AccountSettingsTab[] {
// 	// Helper function to add locale prefix to route
// 	const getLocalizedRoute = (route: string): string => {
// 		if (locale) {
// 			return `/${locale}${route}`;
// 		}
// 		// If locale is not provided, return route as-is
// 		// DO NOT use getRouteWithLocale here as it reads window.location.pathname during render
// 		// which can cause render loops and Turbopack errors if the pathname changes
// 		return route;
// 	};

// 	return [
// 		{
// 			value: 'change-password',
// 			label: t('account_settings.change_password'),
// 			showCondition: !!websiteSettings?.login_and_signup_section_visibility,
// 			path: getLocalizedRoute(ACCOUNT_SETTINGS_ROUTES.CHANGE_PASSWORD)
// 		},
// 		{
// 			value: 'change-profile-picture',
// 			label: t('account_settings.change_profile_picture'),
// 			showCondition: user ? !isSiteEmployer({user}) : false,
// 			path: ACCOUNT_SETTINGS_ROUTES.CHANGE_PROFILE_PICTURE
// 		},
// 		{
// 			value: 'change-security-settings',
// 			label: t('account_settings.security_settings'),
// 			showCondition: !websiteSettings?.enable_multi_factor_authentication_through_email,
// 			path: ACCOUNT_SETTINGS_ROUTES.CHANGE_SECURITY_SETTINGS
// 		},
// 		{
// 			value: 'change-privacy-settings',
// 			label: t('account_settings.privacy_settings'),
// 			showCondition: user ? isJobSeeker({userType: user.type}) : false,
// 			path: ACCOUNT_SETTINGS_ROUTES.CHANGE_PRIVACY_SETTINGS
// 		},
// 		{
// 			value: 'integration-settings',
// 			label: t('account_settings.integration_settings'),
// 			showCondition:
// 				user && websiteSettings
// 					? isAdmin({userType: user.type}) && !!websiteSettings?.microsoft_settings?.enabled
// 					: false,
// 			path: ACCOUNT_SETTINGS_ROUTES.INTEGRATION_SETTINGS
// 		},
// 		{
// 			value: 'update-employer-profile',
// 			label: t('account_settings.update_employer_profile'),
// 			showCondition: user ? isSiteEmployer({user}) : false,
// 			path: ACCOUNT_SETTINGS_ROUTES.UPDATE_EMPLOYER_PROFILE
// 		},
// 		{
// 			value: 'login-activity',
// 			label: t('account_settings.login_activity'),
// 			showCondition: true,
// 			path: ACCOUNT_SETTINGS_ROUTES.LOGIN_ACTIVITY
// 		}
// 	];
// }
import {ACCOUNT_SETTINGS_ROUTES} from '@users/_lib/constants/routes.constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isSiteEmployer, isJobSeeker, isAdmin} from '@users/_lib/utils/user-type';

export type AccountSettingsTab = {
	value: string;
	label: string;
	showCondition: boolean;
	path: string;
};

export function getAccountSettingsTabs(
	t: ITranslateFunction,
	user?: IUserFullData,
	websiteSettings?: IWebsiteSettings,
	locale?: string
): AccountSettingsTab[] {
	const getLocalizedRoute = (route: string): string => {
		if (locale) {
			return `/${locale}${route}`;
		}

		return route;
	};

	return [
		{
			value: 'change-password',
			label: t('account_settings.change_password'),
			showCondition: !!websiteSettings?.login_and_signup_section_visibility,
			path: getLocalizedRoute(ACCOUNT_SETTINGS_ROUTES.CHANGE_PASSWORD)
		},
		{
			value: 'change-profile-picture',
			label: t('account_settings.change_profile_picture'),
			showCondition: user ? !isSiteEmployer({user}) : false,
			path: getLocalizedRoute(ACCOUNT_SETTINGS_ROUTES.CHANGE_PROFILE_PICTURE)
		},
		{
			value: 'change-security-settings',
			label: t('account_settings.security_settings'),
			showCondition: !websiteSettings?.enable_multi_factor_authentication_through_email,
			path: getLocalizedRoute(ACCOUNT_SETTINGS_ROUTES.CHANGE_SECURITY_SETTINGS)
		},
		{
			value: 'change-privacy-settings',
			label: t('account_settings.privacy_settings'),
			showCondition: user ? isJobSeeker({userType: user.type}) : false,
			path: getLocalizedRoute(ACCOUNT_SETTINGS_ROUTES.CHANGE_PRIVACY_SETTINGS)
		},
		{
			value: 'integration-settings',
			label: t('account_settings.integration_settings'),
			showCondition:
				user && websiteSettings
					? isAdmin({userType: user.type}) && !!websiteSettings?.microsoft_settings?.enabled
					: false,
			path: getLocalizedRoute(ACCOUNT_SETTINGS_ROUTES.INTEGRATION_SETTINGS)
		},
		{
			value: 'update-employer-profile',
			label: t('account_settings.update_employer_profile'),
			showCondition: user ? isSiteEmployer({user}) : false,
			path: getLocalizedRoute(ACCOUNT_SETTINGS_ROUTES.UPDATE_EMPLOYER_PROFILE)
		},
		{
			value: 'login-activity',
			label: t('account_settings.login_activity'),
			showCondition: true,
			path: getLocalizedRoute(ACCOUNT_SETTINGS_ROUTES.LOGIN_ACTIVITY)
		}
	];
}

export function getFirstVisibleAccountSettingsPath(
	t: ITranslateFunction,
	user?: IUserFullData,
	websiteSettings?: IWebsiteSettings,
	locale?: string
): string | null {
	const tabs = getAccountSettingsTabs(t, user, websiteSettings, locale);
	const firstVisibleTab = tabs.find((tab) => tab.showCondition && !!tab.path);
	const fallbackTab = tabs.find((tab) => tab.value === 'login-activity');
	const targetPath = firstVisibleTab?.path || fallbackTab?.path;
	if (!targetPath) return null;

	return targetPath.startsWith(`/${locale}/`) ? targetPath : `/${locale}${targetPath}`;
}
