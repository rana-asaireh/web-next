import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {ADMIN_JOBS_ROUTES, JOBSEEKER_JOB_ROUTES} from './constants';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';
import {isSiteEmployer, isSuperAdmin} from '@users/_lib/utils/user-type';
import {JOBS_PERMISSIONS} from '@jobs/_lib/permissions/jobs.permissions';

export const getAdminJobsSideMenuLinks = ({
	t,
	user,
	websiteSettings
}: {
	t: ITranslateFunction;
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): INavItem[] => {
	const {job_vacancy_approver_cycle_enabled} = websiteSettings || {};

	return [
		{
			label: t('budget_vacancies'),
			route: ADMIN_JOBS_ROUTES.BUDGET_VACANCIES,
			routesToActivate: [ADMIN_JOBS_ROUTES.BUDGET_VACANCIES],
			isVisible: JOBS_PERMISSIONS.IS_VIEW_BUDGET_VACANCIES({user})
		},
		{
			label: t('budget_vacancy_approval'),
			route: ADMIN_JOBS_ROUTES.BUDGET_VACANCY_APPROVAL,
			routesToActivate: [ADMIN_JOBS_ROUTES.BUDGET_VACANCY_APPROVAL],
			isVisible:
				JOBS_PERMISSIONS.IS_VIEW_BUDGET_VACANCIES({user}) &&
				!!job_vacancy_approver_cycle_enabled
		},
		{
			label: t('jobs_requisitions'),
			route: ADMIN_JOBS_ROUTES.JOBS_REQUISITIONS,
			routesToActivate: [ADMIN_JOBS_ROUTES.JOBS_REQUISITIONS],
			isVisible: isSiteEmployer({user}),
			requiredRoles: [
				FIXED_ROLES_KEYS.HIRING_MANAGER.key,
				FIXED_ROLES_KEYS.RECRUITER.key,
				FIXED_ROLES_KEYS.INTERVIEWER.key,
				FIXED_ROLES_KEYS.APPROVER.key
			],
			requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST]
		},
		{
			label: t('published_jobs'),
			route: ADMIN_JOBS_ROUTES.PUBLISHED_JOBS,
			routesToActivate: [ADMIN_JOBS_ROUTES.PUBLISHED_JOBS],
			isVisible: isSiteEmployer({user}),
			requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST],
			requiredRoles: [
				FIXED_ROLES_KEYS.RECRUITER.key,
				FIXED_ROLES_KEYS.HIRING_MANAGER.key
			]
		},
		{
			label: t('interviews'),
			route: ADMIN_JOBS_ROUTES.INTERVIEWS,
			routesToActivate: [
				ADMIN_JOBS_ROUTES.INTERVIEWS,
				ADMIN_JOBS_ROUTES.INTERVIEWS_UPCOMING,
				ADMIN_JOBS_ROUTES.INTERVIEWS_SCHEDULED,
				ADMIN_JOBS_ROUTES.INTERVIEWS_SUGGESTED_DATES,
				ADMIN_JOBS_ROUTES.INTERVIEWS_PENDING,
				ADMIN_JOBS_ROUTES.INTERVIEWS_COMPLETED
			],
			isVisible: isSiteEmployer({user}),
			requiredPermissions: [USER_PERMISSIONS.INTERVIEW_SCHEDULE],
			requiredRoles: [FIXED_ROLES_KEYS.INTERVIEWER.key],
			subItems: [
				{
					label: t('upcoming_interviews'),
					route: ADMIN_JOBS_ROUTES.INTERVIEWS_UPCOMING,
					routesToActivate: [ADMIN_JOBS_ROUTES.INTERVIEWS_UPCOMING],
					isVisible: isSiteEmployer({user}),
					requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST],
					requiredRoles: [
						FIXED_ROLES_KEYS.RECRUITER.key,
						FIXED_ROLES_KEYS.HIRING_MANAGER.key,
						FIXED_ROLES_KEYS.INTERVIEWER.key
					]
				},
				{
					label: t('scheduled_interviews'),
					route: ADMIN_JOBS_ROUTES.INTERVIEWS_SCHEDULED,
					routesToActivate: [ADMIN_JOBS_ROUTES.INTERVIEWS_SCHEDULED],
					isVisible: isSiteEmployer({user}),
					requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST],
					requiredRoles: [
						FIXED_ROLES_KEYS.RECRUITER.key,
						FIXED_ROLES_KEYS.HIRING_MANAGER.key,
						FIXED_ROLES_KEYS.INTERVIEWER.key
					]
				},
				{
					label: t('suggested_dates_requests'),
					route: ADMIN_JOBS_ROUTES.INTERVIEWS_SUGGESTED_DATES,
					routesToActivate: [
						ADMIN_JOBS_ROUTES.INTERVIEWS_SUGGESTED_DATES
					],
					isVisible:
						JOBS_PERMISSIONS.IS_VIEW_SUGGESTED_DATES_REQUESTS({
							user,
							websiteSettings
						})
				},
				{
					label: t('pending_interview_scheduling'),
					route: ADMIN_JOBS_ROUTES.INTERVIEWS_PENDING,
					routesToActivate: [ADMIN_JOBS_ROUTES.INTERVIEWS_PENDING],
					requiredPermissions: [USER_PERMISSIONS.INTERVIEW_SCHEDULE]
				},
				{
					label: t('completed_interviews'),
					route: ADMIN_JOBS_ROUTES.INTERVIEWS_COMPLETED,
					routesToActivate: [ADMIN_JOBS_ROUTES.INTERVIEWS_COMPLETED],
					requiredRoles: [
						FIXED_ROLES_KEYS.INTERVIEWER.key,
						FIXED_ROLES_KEYS.HIRING_MANAGER.key,
						FIXED_ROLES_KEYS.RECRUITER.key
					],
					requiredPermissions: [USER_PERMISSIONS.JOB_POST_LIST],
					isVisible: isSiteEmployer({user})
				}
			]
		},
		{
			label: t('shared_profiles'),
			route: ADMIN_JOBS_ROUTES.SHARED_PROFILES,
			routesToActivate: [],
			isVisible: JOBS_PERMISSIONS.IS_VIEW_SHARED_PROFILE_PAGE({user})
		},
		{
			label: t('shared_offers'),
			route: ADMIN_JOBS_ROUTES.SHARED_OFFERS,
			routesToActivate: [
				ADMIN_JOBS_ROUTES.SHARED_OFFERS,
				ADMIN_JOBS_ROUTES.SHARED_OFFERS_REQUISITIONS,
				ADMIN_JOBS_ROUTES.SHARED_OFFERS_WITH_CANDIDATES
			],
			isVisible: JOBS_PERMISSIONS.IS_VIEW_SHARED_OFFERS_PAGE({user}),
			subItems: [
				{
					label: t('offer_requisitions'),
					route: ADMIN_JOBS_ROUTES.SHARED_OFFERS_REQUISITIONS,
					routesToActivate: [
						ADMIN_JOBS_ROUTES.SHARED_OFFERS_REQUISITIONS
					],
					isVisible: true
				},
				{
					label: t('offers_shared_with_candidates'),
					route: ADMIN_JOBS_ROUTES.SHARED_OFFERS_WITH_CANDIDATES,
					routesToActivate: [
						ADMIN_JOBS_ROUTES.SHARED_OFFERS_WITH_CANDIDATES
					],
					isVisible: true
				}
			]
		},
		{
			label: t('shared_applicants'),
			route: ADMIN_JOBS_ROUTES.SHARED_APPLICANTS,
			routesToActivate: [ADMIN_JOBS_ROUTES.SHARED_APPLICANTS],
			requiredRoles: [
				FIXED_ROLES_KEYS.HIRING_MANAGER.key,
				FIXED_ROLES_KEYS.RECRUITER.key,
				FIXED_ROLES_KEYS.OFFICER.key
			],
			isVisible:
				isSuperAdmin({userPermissions: user.permissions}) ||
				isSiteEmployer({user})
		}
	];
};
export const getJobseekerJobsSideMenuLinks = ({
	t,
	websiteSettings,
	user
}: {
	t: ITranslateFunction;
	websiteSettings?: IWebsiteSettings;
	user?: IUserFullData;
}): INavItem[] => [
	{
		label: t('jobseeker_all_jobs'),
		route: JOBSEEKER_JOB_ROUTES.JOBSEEKER_ALL_JOBS,
		routesToActivate: [JOBSEEKER_JOB_ROUTES.JOBSEEKER_ALL_JOBS],
		isVisible: !websiteSettings?.hide_jobs_from_candidate_side
	},
	{
		label: t('jobseeker_my_jobs'),
		route: JOBSEEKER_JOB_ROUTES.JOBSEEKER_MY_JOBS,
		routesToActivate: [JOBSEEKER_JOB_ROUTES.JOBSEEKER_MY_JOBS],
		isVisible: !websiteSettings?.hide_jobs_from_candidate_side
	},
	{
		label: t('jobseeker_referred_candidates'),
		route: JOBSEEKER_JOB_ROUTES.JOBSEEKER_REFERRED_CANDIDATES,
		routesToActivate: [JOBSEEKER_JOB_ROUTES.JOBSEEKER_REFERRED_CANDIDATES],
		isVisible: !!(
			websiteSettings?.show_referred_candidates_from_candidate_side &&
			user?.is_internal
		)
	},
	{
		label: t('jobseeker_suggested_jobs'),
		route: JOBSEEKER_JOB_ROUTES.JOBSEEKER_SUGGESTED_JOBS,
		routesToActivate: [JOBSEEKER_JOB_ROUTES.JOBSEEKER_SUGGESTED_JOBS],
		isVisible: websiteSettings?.show_job_suggestions
	}
];
