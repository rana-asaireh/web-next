import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';
import {hasPermissions, hasRoles} from '@users/_lib/utils/user-permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const JOBS_ROUTES = {
	JOBS: (user?: IUserFullData): string => {
		const {roles: userRoles, permissions} = user || {};
		if (userRoles) {
			if (
				hasRoles({
					userRoles,
					requiredRoles: [FIXED_ROLES_KEYS.HIRING_MANAGER.key]
				}) &&
				!hasRoles({
					userRoles,
					requiredRoles: [FIXED_ROLES_KEYS.RECRUITER.key]
				})
			) {
				return ADMIN_JOBS_ROUTES.SHARED_PROFILES;
			} else if (
				hasRoles({
					userRoles,
					requiredRoles: [FIXED_ROLES_KEYS.RECRUITER.key]
				}) ||
				(permissions &&
					hasPermissions({
						userPermissions: permissions,
						requiredPermissions: [USER_PERMISSIONS.JOB_POST_TAB_VIEW]
					}))
			) {
				return ADMIN_JOBS_ROUTES.BUDGET_VACANCIES;
			} else if (
				hasRoles({
					userRoles,
					requiredRoles: [FIXED_ROLES_KEYS.OFFICER.key]
				})
			) {
				return ADMIN_JOBS_ROUTES.SHARED_APPLICANTS;
			} else if (
				hasRoles({
					userRoles,
					requiredRoles: [FIXED_ROLES_KEYS.INTERVIEWER.key]
				})
			) {
				return ADMIN_JOBS_ROUTES.INTERVIEWS_UPCOMING;
			}
		}

		return ADMIN_JOBS_ROUTES.BUDGET_VACANCIES;
	},
	JOBSEEKER_JOBS: (websiteSettings?: IWebsiteSettings): string => {
		if (!websiteSettings?.hide_jobs_from_candidate_side) {
			return JOBSEEKER_JOB_ROUTES.JOBSEEKER_ALL_JOBS;
		} else if (!websiteSettings?.hide_my_jobs_from_candidate_side) {
			return JOBSEEKER_JOB_ROUTES.JOBSEEKER_MY_JOBS;
		}

		return JOBSEEKER_JOB_ROUTES.JOBSEEKER_SUGGESTED_JOBS;
	},
	SUGGESTED_CANDIDATE: (jobId: string): string => `/jobs/${jobId}/suggested-candidates`,
	APPLICATIONS: (jobId: string): string => `/jobs/${jobId}/applications`,
	ADD_JOB: '/jobs/add-job',
	APPLICATION_HIRING_PROCESS: (jobApplicationId: string): string => `/jobs/hiring-process/${jobApplicationId}`,
	EDIT_JOB: '/jobs/edit-job/[jobId]',
	ADMIN_JOBS: '/jobs/admin-list'
};

export const ADMIN_JOBS_ROUTES = {
	BUDGET_VACANCIES: '/admin/man-power-plan/budget-vacancies',
	BUDGET_VACANCY_APPROVAL: '/admin/man-power-plan/budget-vacancy-approval',
	JOBS_REQUISITIONS: '/admin/man-power-plan/jobs-requisitions',
	PUBLISHED_JOBS: '/admin/man-power-plan/published-jobs',
	INTERVIEWS: '/admin/man-power-plan/interviews',
	INTERVIEWS_UPCOMING: '/admin/man-power-plan/interviews/upcoming',
	INTERVIEWS_SCHEDULED: '/admin/man-power-plan/interviews/scheduled',
	INTERVIEWS_SUGGESTED_DATES: '/admin/man-power-plan/interviews/suggested-dates-request',
	INTERVIEWS_PENDING: '/admin/man-power-plan/interviews/pending-interviews-scheduling',
	INTERVIEWS_COMPLETED: '/admin/man-power-plan/interviews/completed',
	DETAILS: '/admin/man-power-plan/details',
	SHARED_OFFERS: '/admin/man-power-plan/shared-offers',
	SHARED_PROFILES: '/admin/man-power-plan/shared-profiles',
	SHARED_OFFERS_REQUISITIONS: '/admin/man-power-plan/shared-offers/offer-requisitions',
	SHARED_OFFERS_WITH_CANDIDATES: '/admin/man-power-plan/shared-offers/with-candidates',
	SHARED_APPLICANTS: '/admin/man-power-plan/shared-applicants'
} as const;

export const JOBSEEKER_JOB_ROUTES = {
	JOBSEEKER_ALL_JOBS: '/job-seeker/jobs/all-jobs',
	JOBSEEKER_MY_JOBS: '/job-seeker/jobs/my-jobs',
	JOBSEEKER_REFERRED_CANDIDATES: '/job-seeker/jobs/referred-candidates',
	JOBSEEKER_SUGGESTED_JOBS: '/job-seeker/jobs/suggested-jobs'
};

export const PUBLIC_JOBS_ROUTES = {
	ALL_PUBLIC_JOBS: '/all-jobs'
};

export const COURSES_ROUTES = {
	LIST: '/jobs/courses',
	CREATE: '/jobs/courses/create',
	DETAILS: (id = '[id]'): string => `/public/courses/${id}`,
	UPDATE: (id = '[id]'): string => `/jobs/courses/update/${id}`,
	COURSE_APPLICATION: ({id}: {id: string}): string => `/admin/talent-acquisition/course-application/${id}`
};

export const JOBS_DYNAMIC_ROUTES = [
	'/jobs/[jobId]/applications',
	'/jobs/[jobId]/suggested-candidates',
	'/jobs/edit-job/[jobId]',
	'/jobs/hiring-process/[jobApplicationId]',
	COURSES_ROUTES.UPDATE()
];

export const JOB_TEMPLATES_ROUTES = {
	JOB_TEMPLATES: '/settings/job-templates',
	JOB_TEMPLATES_CREATE: '/admin/job-templates/create',
	JOB_TEMPLATES_UPDATE: ({jobTemplateId}: {jobTemplateId: string}): string => `/admin/job-templates/${jobTemplateId}`
};
