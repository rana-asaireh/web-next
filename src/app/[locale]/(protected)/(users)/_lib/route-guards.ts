import {IGuards} from '@auth/_lib/models/guard.interface';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/routes.constants';
import {isAllowedToAccessJobSeekerAllCourses} from '@users/jobseeker/(main-layout-with-side-navigation)/courses/all-courses/_guards/guard';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessChangePassword} from '@users/user-settings/change-password/_guards/guard';
import {isAllowedToAccessSecuritySettings} from '@users/user-settings/change-security-settings/_guards/guard';
import {isAllowedToAccessChangeProfilePicture} from '@users/user-settings/change-profile-picture/_guards/guard';
import {isAllowedToAccessPrivacySettings} from '@users/user-settings/change-privacy-settings/_guards/guard';
import {isAllowedToAccessIntegrationSettings} from '@users/user-settings/integration-settings/_guards/guard';
import {isAllowedToAccessUpdateEmployerProfile} from '@users/user-settings/update-employer-profile/_guards/guard';
import {isAllowedToAccessLoginActivity} from '@users/user-settings/login-activity/_guards/guard';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {USER_SETTINGS_ROUTES} from '@users/_lib/constants/routes.constants';

export const USERS_GUARD: IGuards = {
	[JOBSEEKER_ROUTES.ALL_COURSES]: (user, websiteSettings) =>
		isAllowedToAccessJobSeekerAllCourses({user, websiteSettings}),
	[USER_SETTINGS_ROUTES.CHANGE_PASSWORD]: (_user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
		isAllowedToAccessChangePassword({_user, websiteSettings}),
	[USER_SETTINGS_ROUTES.CHANGE_SECURITY_SETTINGS]: (_user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
		isAllowedToAccessSecuritySettings({_user, websiteSettings}),
	[USER_SETTINGS_ROUTES.CHANGE_PROFILE_PICTURE]: (user: IUserFullData) =>
		isAllowedToAccessChangeProfilePicture({user}),
	[USER_SETTINGS_ROUTES.CHANGE_PRIVACY_SETTINGS]: (user: IUserFullData) => isAllowedToAccessPrivacySettings({user}),
	[USER_SETTINGS_ROUTES.INTEGRATION_SETTINGS]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
		isAllowedToAccessIntegrationSettings({user, websiteSettings}),
	[USER_SETTINGS_ROUTES.UPDATE_EMPLOYER_PROFILE]: (user: IUserFullData) =>
		isAllowedToAccessUpdateEmployerProfile({user}),
	[USER_SETTINGS_ROUTES.LOGIN_ACTIVITY]: (_user: IUserFullData) => isAllowedToAccessLoginActivity({_user})
};
