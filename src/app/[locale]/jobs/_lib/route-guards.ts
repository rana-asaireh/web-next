import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessApplications} from '@jobs/[jobId]/applications/_guards/guard';
import {isAllowedToAccessJobApplicationHiringProcess} from '@jobs/hiring-process/[application-id]/_guards/guard';
import {COURSES_ROUTES, JOBS_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {isAllowedToAccessEmployerJobsList} from '@jobs/list/_guards/guard';
import {isAllowedToAccessEmployerSuggestedCandidates} from '@jobs/[jobId]/suggested-candidates/_guards/guard';
import {isAllowedToAccessEmployerAddJob} from '@jobs/add-job/_guards/guards';
import {isAllowedToAccessEmployerEditJob} from '@jobs/edit-job/[jobId]/_guards/guards';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessAdminJobsList} from '../admin-list/_guards/guard';
import {isAllowedToAccessCoursesCreatePage} from '@jobs/(base-layout)/courses/create/_guards/guard';
import {isAllowedToAccessCoursesListPage} from '@jobs/(main-layout-with-side-navigation)/courses/_guards/guard';
import {isAllowedToAccessCoursesUpdatePage} from '@jobs/(base-layout)/courses/update/[id]/_guards/guard';

export const JOBS_GUARD: IGuards = {
	'/jobs/[jobId]/applications': (user: IUserFullData) => isAllowedToAccessApplications({user}),
	'/jobs/hiring-process/[jobApplicationId]': (user: IUserFullData) =>
		isAllowedToAccessJobApplicationHiringProcess({user}),
	[JOBS_ROUTES.JOBS()]: (user: IUserFullData) => isAllowedToAccessEmployerJobsList({user}),
	'/jobs/[jobId]/suggested-candidates': (user: IUserFullData) => isAllowedToAccessEmployerSuggestedCandidates({user}),
	[JOBS_ROUTES.ADD_JOB]: (user: IUserFullData) => isAllowedToAccessEmployerAddJob({user}),
	'/jobs/edit-job/[jobId]': (user: IUserFullData) => isAllowedToAccessEmployerEditJob({user}),
	[JOBS_ROUTES.ADMIN_JOBS]: (user: IUserFullData) => isAllowedToAccessAdminJobsList({user}),
	[COURSES_ROUTES.LIST]: (user: IUserFullData) => isAllowedToAccessCoursesListPage({user}),
	[COURSES_ROUTES.CREATE]: (user: IUserFullData) => isAllowedToAccessCoursesCreatePage({user}),
	[COURSES_ROUTES.UPDATE]: (user: IUserFullData) => isAllowedToAccessCoursesUpdatePage({user})
};
