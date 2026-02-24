import {ITranslateFunction} from '@bloovo/web-core/models';
import {getDefaultUserSettingsPage} from '@users/_lib/utils/user-settings/user-settings-tab';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const JOBSEEKER_ROUTES = {
	JOBSEEKER_PROFILE: '/job-seeker/profile'
};

export const USERS_DYNAMIC_ROUTES = ['/jobseeker/profile/[jobseekerId]'];

export const USER_SETTINGS_ROUTES = {
	SETTINGS: ({
		user,
		websiteSettings,
		t
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
		t: ITranslateFunction;
	}): string => {
		return getDefaultUserSettingsPage(t, user, websiteSettings) || '';
	},
	CHANGE_PASSWORD: '/user-settings/change-password',
	CHANGE_PROFILE_PICTURE: '/user-settings/change-profile-picture',
	CHANGE_SECURITY_SETTINGS: '/user-settings/change-security-settings',
	CHANGE_PRIVACY_SETTINGS: '/user-settings/change-privacy-settings',
	INTEGRATION_SETTINGS: '/user-settings/integration-settings',
	UPDATE_EMPLOYER_PROFILE: '/user-settings/update-employer-profile',
	LOGIN_ACTIVITY: '/user-settings/login-activity'
};
