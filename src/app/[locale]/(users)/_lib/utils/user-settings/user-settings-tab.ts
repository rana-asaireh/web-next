import {USER_SETTINGS_ROUTES} from '@users/_lib/constants/routes.constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {IKbTab} from '@bloovo/web-core/ui';
import {USER_SETTINGS_PERMISSIONS} from '@users/_lib/permissions/user-settings.permissions';
import {findFirstAccessibleRoute} from '@auth/_lib/utils/accessible-routes';
import {IUserSettingsTab} from '@users/_lib/models/user-settings.interface';

export const getUserSettingsTabs = (
	t: ITranslateFunction,
	user?: IUserFullData,
	websiteSettings?: IWebsiteSettings
): IUserSettingsTab[] => {
	return [
		{
			value: 'change-password',
			label: t('user_settings.change_password'),
			...USER_SETTINGS_PERMISSIONS.canViewChangePassword({_user: user as IUserFullData, websiteSettings}),
			route: getRouteWithLocale({route: USER_SETTINGS_ROUTES.CHANGE_PASSWORD}),
			routesToActivate: []
		},
		{
			value: 'change-profile-picture',
			label: t('user_settings.change_profile_picture'),
			...USER_SETTINGS_PERMISSIONS.canViewChangeProfilePicture({user: user as IUserFullData}),
			route: getRouteWithLocale({route: USER_SETTINGS_ROUTES.CHANGE_PROFILE_PICTURE}),
			routesToActivate: []
		},
		{
			value: 'change-security-settings',
			label: t('technical_settings.security_settings'),
			...USER_SETTINGS_PERMISSIONS.canViewChangeSecuritySettings({
				_user: user as IUserFullData,
				websiteSettings
			}),
			route: getRouteWithLocale({route: USER_SETTINGS_ROUTES.CHANGE_SECURITY_SETTINGS}),
			routesToActivate: []
		},
		{
			value: 'change-privacy-settings',
			label: t('technical_settings.privacy_settings'),
			...USER_SETTINGS_PERMISSIONS.canViewChangePrivacySettings({user: user as IUserFullData}),
			route: getRouteWithLocale({route: USER_SETTINGS_ROUTES.CHANGE_PRIVACY_SETTINGS}),
			routesToActivate: []
		},
		{
			value: 'integration-settings',
			label: t('user_settings.integration_settings'),
			...USER_SETTINGS_PERMISSIONS.canViewIntegrationSettings({user: user as IUserFullData, websiteSettings}),
			route: getRouteWithLocale({route: USER_SETTINGS_ROUTES.INTEGRATION_SETTINGS}),
			routesToActivate: []
		},
		{
			value: 'update-employer-profile',
			label: t('user_settings.update_profile'),
			...USER_SETTINGS_PERMISSIONS.canViewUpdateEmployerProfile({user: user as IUserFullData}),
			route: getRouteWithLocale({route: USER_SETTINGS_ROUTES.UPDATE_EMPLOYER_PROFILE}),
			routesToActivate: []
		},
		{
			value: 'login-activity',
			label: t('user_settings.login_activity'),
			...USER_SETTINGS_PERMISSIONS.canViewLoginActivity({_user: user as IUserFullData}),
			route: getRouteWithLocale({route: USER_SETTINGS_ROUTES.LOGIN_ACTIVITY}),
			routesToActivate: []
		}
	];
};

export function getUserSettingsVisibleTabs(
	t: ITranslateFunction,
	user?: IUserFullData,
	websiteSettings?: IWebsiteSettings
): IKbTab[] {
	const allTabs = getUserSettingsTabs(t, user, websiteSettings);

	return allTabs
		.filter((tab) => tab?.isVisible)
		.map(({value, label, route}) => ({
			value,
			label,
			path: route
		}));
}

export const getDefaultUserSettingsPage = (
	t: ITranslateFunction,
	user: IUserFullData,
	websiteSettings?: IWebsiteSettings
): string => {
	const userSettingsTabs = getUserSettingsTabs(t, user, websiteSettings);

	return findFirstAccessibleRoute(userSettingsTabs, user) || '';
};
