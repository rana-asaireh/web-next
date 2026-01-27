import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessEmployerProfileShowProfile} from '@users/jobseeker/profile/[jobseekerId]/_guards/guard';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessChangePassword} from '@/app/[locale]/(users)/account-settings/change-password/_guards/guard';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {ACCOUNT_SETTINGS_ROUTES} from '@users/_lib/constants/routes.constants';
// import {isAllowedToAccessAccountSettingsPage} from '@/app/[locale]/(users)/account-settings/_guards/guard';

export const USERS_GUARD: IGuards = {
	'/jobseeker/profile/[jobseekerId]': (user: IUserFullData) => isAllowedToAccessEmployerProfileShowProfile({user}),
	[ACCOUNT_SETTINGS_ROUTES.CHANGE_PASSWORD]: (_user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
		isAllowedToAccessChangePassword({_user, websiteSettings})
	// [ACCOUNT_SETTINGS_ROUTES.ACCOUNT_SETTINGS]: (_user: IUserFullData) => isAllowedToAccessAccountSettingsPage({_user})
};
