import {ITranslateFunction} from '@bloovo/web-core/models';
import {getDefaultAccountSettingsPage} from '@users/_lib/utils/account-settings/get-account-settings-tab';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const JOBSEEKER_ROUTES = {
	JOBSEEKER_PROFILE: '/job-seeker/profile'
};

export const USERS_DYNAMIC_ROUTES = ['/jobseeker/profile/[jobseekerId]'];

export const ACCOUNT_SETTINGS_ROUTES = {
	SETTINGS: ({
		user,
		websiteSettings,
		t
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
		t: ITranslateFunction;
	}): string => {
		return getDefaultAccountSettingsPage(t, user, websiteSettings) || '';
	},
	CHANGE_PASSWORD: '/account-settings/change-password',
	CHANGE_PROFILE_PICTURE: '/account-settings/change-profile-picture',
	CHANGE_SECURITY_SETTINGS: '/account-settings/change-security-settings',
	CHANGE_PRIVACY_SETTINGS: '/account-settings/change-privacy-settings',
	INTEGRATION_SETTINGS: '/account-settings/integration-settings',
	UPDATE_EMPLOYER_PROFILE: '/account-settings/update-employer-profile',
	LOGIN_ACTIVITY: '/account-settings/login-activity'
};
