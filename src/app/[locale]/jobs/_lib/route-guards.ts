import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessApplications} from '@jobs/[jobId]/applications/_guards/guard';
import {isAllowedToAccessJobApplicationHiringProcess} from '@jobs/hiring-process/[application-id]/_guards/guard';
import {JOBS_ROUTES} from '@jobs/_lib/constants/constants';
import {isAllowedToAccessEmployerJobsList} from '@jobs/list/_guards/guard';
import {isAllowedToAccessEmployerSuggestedCandidates} from '@jobs/[jobId]/suggested-candidates/_guards/guard';
import {isAllowedToAccessEmployerAddJob} from '@jobs/add-job/_guards/guards';
import {isAllowedToAccessEmployerEditJob} from '@jobs/edit-job/[jobId]/_guards/guards';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessAdminJobsList} from '../admin-list/_guards/guard';

export const JOBS_GUARD: IGuards = {
	'/jobs/[jobId]/applications': (user: IUserLightDataWithPermissions) =>
		isAllowedToAccessApplications({user}),
	'/jobs/hiring-process/[jobApplicationId]': (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessJobApplicationHiringProcess({user}),
	[JOBS_ROUTES.JOBS_LIST()]: (user: IUserLightDataWithPermissions) =>
		isAllowedToAccessEmployerJobsList({user}),
	'/jobs/[jobId]/suggested-candidates': (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessEmployerSuggestedCandidates({user}),
	[JOBS_ROUTES.ADD_JOB]: (user: IUserLightDataWithPermissions) =>
		isAllowedToAccessEmployerAddJob({user}),
	'/jobs/edit-job/[jobId]': (user: IUserLightDataWithPermissions) =>
		isAllowedToAccessEmployerEditJob({user}),
	[JOBS_ROUTES.ADMIN_JOBS]: (user: IUserLightDataWithPermissions) =>
		isAllowedToAccessAdminJobsList({user})
};
