import {ACCOUNT_SETTINGS_ROUTES} from '@users/_lib/constants/routes.constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {IKbTab} from '@bloovo/web-core/ui';
import {ACCOUNT_SETTINGS_PERMISSIONS} from '@users/_lib/permissions/account-settings.permissions';
import {findFirstAccessibleRoute} from '@auth/_lib/utils/accessible-routes';
import {IAccountSettingsTab} from '@users/_lib/models/account-settings.interface';

export const getAccountSettingsTabs = (
	t: ITranslateFunction,
	user?: IUserFullData,
	websiteSettings?: IWebsiteSettings
): IAccountSettingsTab[] => {
	return [
		{
			value: 'change-password',
			label: t('user_settings.change_password'),
			...ACCOUNT_SETTINGS_PERMISSIONS.canViewChangePassword({_user: user as IUserFullData, websiteSettings}),
			route: getRouteWithLocale({route: ACCOUNT_SETTINGS_ROUTES.CHANGE_PASSWORD}),
			routesToActivate: []
		},
		{
			value: 'change-profile-picture',
			label: t('user_settings.change_profile_picture'),
			...ACCOUNT_SETTINGS_PERMISSIONS.canViewChangeProfilePicture({user: user as IUserFullData}),
			route: getRouteWithLocale({route: ACCOUNT_SETTINGS_ROUTES.CHANGE_PROFILE_PICTURE}),
			routesToActivate: []
		},
		{
			value: 'change-security-settings',
			label: t('technical_settings.security_settings'),
			...ACCOUNT_SETTINGS_PERMISSIONS.canViewChangeSecuritySettings({
				_user: user as IUserFullData,
				websiteSettings
			}),
			route: getRouteWithLocale({route: ACCOUNT_SETTINGS_ROUTES.CHANGE_SECURITY_SETTINGS}),
			routesToActivate: []
		},
		{
			value: 'change-privacy-settings',
			label: t('technical_settings.privacy_settings'),
			...ACCOUNT_SETTINGS_PERMISSIONS.canViewChangePrivacySettings({user: user as IUserFullData}),
			route: getRouteWithLocale({route: ACCOUNT_SETTINGS_ROUTES.CHANGE_PRIVACY_SETTINGS}),
			routesToActivate: []
		},
		{
			value: 'integration-settings',
			label: t('user_settings.integration_settings'),
			...ACCOUNT_SETTINGS_PERMISSIONS.canViewIntegrationSettings({user: user as IUserFullData, websiteSettings}),
			route: getRouteWithLocale({route: ACCOUNT_SETTINGS_ROUTES.INTEGRATION_SETTINGS}),
			routesToActivate: []
		},
		{
			value: 'update-employer-profile',
			label: t('user_settings.update_profile'),
			...ACCOUNT_SETTINGS_PERMISSIONS.canViewUpdateEmployerProfile({user: user as IUserFullData}),
			route: getRouteWithLocale({route: ACCOUNT_SETTINGS_ROUTES.UPDATE_EMPLOYER_PROFILE}),
			routesToActivate: []
		},
		{
			value: 'login-activity',
			label: t('user_settings.login_activity'),
			...ACCOUNT_SETTINGS_PERMISSIONS.canViewLoginActivity({_user: user as IUserFullData}),
			route: getRouteWithLocale({route: ACCOUNT_SETTINGS_ROUTES.LOGIN_ACTIVITY}),
			routesToActivate: []
		}
	];
};

export function getAccountSettingsVisibleTabs(
	t: ITranslateFunction,
	user?: IUserFullData,
	websiteSettings?: IWebsiteSettings
): IKbTab[] {
	const allTabs = getAccountSettingsTabs(t, user, websiteSettings);

	return allTabs
		.filter((tab) => tab?.isVisible)
		.map(({value, label, route}) => ({
			value,
			label,
			path: route
		}));
}

export const getDefaultAccountSettingsPage = (
	t: ITranslateFunction,
	user: IUserFullData,
	websiteSettings?: IWebsiteSettings
): string => {
	const accountSettingsTabs = getAccountSettingsTabs(t, user, websiteSettings);

	return findFirstAccessibleRoute(accountSettingsTabs, user) || '';
};
