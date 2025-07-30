import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isAllowedToAccessEmployersList} from '@users/employer/list/_guards/guard';
import {ROUTES} from '@auth/_lib/constants/constants';
import {isAllowedToAccessEmployerEditProfile} from '@users/employer/edit-profile/_guards/guard';
import {isAllowedToAccessEmployerProfile} from '@users/employer/profile/_guards/guard';
import {isAllowedToAccessEmployerProfileShowProfile} from '@users/jobseeker/profile/[jobseekerId]/_guards/guard';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {ADMIN_EMPLOYERS_ROUTES} from './constants/constants';

export const USERS_GUARD: IGuards = {
	[ADMIN_EMPLOYERS_ROUTES.ADMIN_EMPLOYERS]: (user: IUserLoginData) =>
		isAllowedToAccessEmployersList({user}),
	[ROUTES.EMPLOYER_EDIT_PROFILE]: (user: IUserLoginData) =>
		isAllowedToAccessEmployerEditProfile({user}),
	[ROUTES.EMPLOYER_PROFILE]: (user: IUserLoginData) =>
		isAllowedToAccessEmployerProfile({user}),
	[ADMIN_EMPLOYERS_ROUTES.EMPLOYERS_PROFILE]: (user: IUserLoginData) =>
		isAllowedToAccessEmployerProfile({user}),
	'/jobseeker/profile/[jobseekerId]': (user: IUserLoginData) =>
		isAllowedToAccessEmployerProfileShowProfile({user})
};
