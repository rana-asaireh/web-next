import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessEmployerProfileShowProfile} from '@users/jobseeker/profile/[jobseekerId]/_guards/guard';
import {IGuards} from '@auth/_lib/models/guard.interface';

export const USERS_GUARD: IGuards = {
	'/jobseeker/profile/[jobseekerId]': (user: IUserLightDataWithPermissions) =>
		isAllowedToAccessEmployerProfileShowProfile({user})
};
