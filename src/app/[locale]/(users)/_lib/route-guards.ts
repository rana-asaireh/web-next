import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessEmployerProfileShowProfile} from '@users/jobseeker/profile/[jobseekerId]/_guards/guard';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessJobTemplatePage} from '@admin/job-templates/_guard/guard';
import {JOB_TEMPLATES_ROUTES} from '@users/_lib/constants/constants';

export const USERS_GUARD: IGuards = {
	'/jobseeker/profile/[jobseekerId]': (user: IUserFullData) => isAllowedToAccessEmployerProfileShowProfile({user})
};

export const JOB_TEMPLATES_GUARD: IGuards = {
	[JOB_TEMPLATES_ROUTES.JOB_TEMPLATES]: (user: IUserFullData) => isAllowedToAccessJobTemplatePage({user})
};
