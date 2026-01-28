import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessEmployerProfileShowProfile} from '@users/jobseeker/profile/[jobseekerId]/_guards/guard';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessChangePassword} from '@users/account-settings/change-password/_guards/guard';
import {isAllowedToAccessSecuritySettings} from '@users/account-settings/change-security-settings/_guards/guard';
import {isAllowedToAccessChangeProfilePicture} from '@users/account-settings/change-profile-picture/_guards/guard';
import {isAllowedToAccessPrivacySettings} from '@users/account-settings/change-privacy-settings/_guards/guard';
import {isAllowedToAccessIntegrationSettings} from '@users/account-settings/integration-settings/_guards/guard';
import {isAllowedToAccessUpdateEmployerProfile} from '@users/account-settings/update-employer-profile/_guards/guard';
import {isAllowedToAccessLoginActivity} from '@users/account-settings/login-activity/_guards/guard';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {ACCOUNT_SETTINGS_ROUTES} from '@users/_lib/constants/routes.constants';
import {isAllowedToAccessAccountSettingsPage} from '@/app/[locale]/(users)/account-settings/_guards/guard';

export const USERS_GUARD: IGuards = {
	'/jobseeker/profile/[jobseekerId]': (user: IUserFullData) => isAllowedToAccessEmployerProfileShowProfile({user}),
	[ACCOUNT_SETTINGS_ROUTES.CHANGE_PASSWORD]: (_user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
		isAllowedToAccessChangePassword({_user, websiteSettings}),
	[ACCOUNT_SETTINGS_ROUTES.CHANGE_SECURITY_SETTINGS]: (_user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
		isAllowedToAccessSecuritySettings({_user, websiteSettings}),
	[ACCOUNT_SETTINGS_ROUTES.CHANGE_PROFILE_PICTURE]: (user: IUserFullData) =>
		isAllowedToAccessChangeProfilePicture({user}),
	[ACCOUNT_SETTINGS_ROUTES.CHANGE_PRIVACY_SETTINGS]: (user: IUserFullData) =>
		isAllowedToAccessPrivacySettings({user}),
	[ACCOUNT_SETTINGS_ROUTES.INTEGRATION_SETTINGS]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
		isAllowedToAccessIntegrationSettings({user, websiteSettings}),
	[ACCOUNT_SETTINGS_ROUTES.UPDATE_EMPLOYER_PROFILE]: (user: IUserFullData) =>
		isAllowedToAccessUpdateEmployerProfile({user}),
	[ACCOUNT_SETTINGS_ROUTES.LOGIN_ACTIVITY]: (_user: IUserFullData) => isAllowedToAccessLoginActivity({_user}),
	[ACCOUNT_SETTINGS_ROUTES.ACCOUNT_SETTINGS]: (_user: IUserFullData) => isAllowedToAccessAccountSettingsPage({_user})
};
