import {ACCOUNT_SETTINGS_ROUTES} from '@users/_lib/constants/routes.constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isSiteEmployer, isJobSeeker, isAdmin} from '@users/_lib/utils/user-type';
import {IAccountSettingsTab} from '@users/_lib/models/account-settings.interface';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {IKbTab} from '@bloovo/web-core/ui';

export function getAccountSettingsTabs(
	t: ITranslateFunction,
	user?: IUserFullData,
	websiteSettings?: IWebsiteSettings
): IAccountSettingsTab[] {
	return [
		{
			value: 'change-password',
			label: t('user_settings.change_password'),
			showCondition: !!websiteSettings?.login_and_signup_section_visibility,
			path: getRouteWithLocale({route: ACCOUNT_SETTINGS_ROUTES.CHANGE_PASSWORD})
		},
		{
			value: 'change-profile-picture',
			label: t('user_settings.change_profile_picture'),
			showCondition: !isSiteEmployer({user: user as IUserFullData}),
			path: getRouteWithLocale({route: ACCOUNT_SETTINGS_ROUTES.CHANGE_PROFILE_PICTURE})
		},
		{
			value: 'change-security-settings',
			label: t('technical_settings.security_settings'),
			showCondition: !websiteSettings?.enable_multi_factor_authentication_through_email,
			path: getRouteWithLocale({route: ACCOUNT_SETTINGS_ROUTES.CHANGE_SECURITY_SETTINGS})
		},
		{
			value: 'change-privacy-settings',
			label: t('technical_settings.privacy_settings'),
			showCondition: user ? isJobSeeker({userType: user.type}) : false,
			path: getRouteWithLocale({route: ACCOUNT_SETTINGS_ROUTES.CHANGE_PRIVACY_SETTINGS})
		},
		{
			value: 'integration-settings',
			label: t('user_settings.integration_settings'),
			showCondition: !!user && isAdmin({userType: user.type}) && !!websiteSettings?.microsoft_settings?.enabled,
			path: getRouteWithLocale({route: ACCOUNT_SETTINGS_ROUTES.INTEGRATION_SETTINGS})
		},
		{
			value: 'update-employer-profile',
			label: t('user_settings.update_profile'),
			showCondition: user ? isSiteEmployer({user}) : false,
			path: getRouteWithLocale({route: ACCOUNT_SETTINGS_ROUTES.UPDATE_EMPLOYER_PROFILE})
		},
		{
			value: 'login-activity',
			label: t('user_settings.login_activity'),
			showCondition: true,
			path: getRouteWithLocale({route: ACCOUNT_SETTINGS_ROUTES.LOGIN_ACTIVITY})
		}
	];
}

export function getAccountSettingsVisibleTabs(
	t: ITranslateFunction,
	user?: IUserFullData,
	websiteSettings?: IWebsiteSettings
): IKbTab[] {
	const allTabs = getAccountSettingsTabs(t, user, websiteSettings);

	return allTabs
		.filter((tab) => tab.showCondition)
		.map(({value, label, path}) => ({
			value,
			label,
			path
		}));
}

export function getFirstVisibleAccountSettingsPath(
	t: ITranslateFunction,
	user?: IUserFullData,
	websiteSettings?: IWebsiteSettings
): string {
	return getAccountSettingsTabs(t, user, websiteSettings).find((tab) => tab.showCondition && !!tab.path)!.path;
}
