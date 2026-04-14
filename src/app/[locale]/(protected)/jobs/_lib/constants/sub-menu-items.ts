import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {ADMIN_JOBS_ROUTES, COURSES_ROUTES, JOBSEEKER_JOB_ROUTES} from './routes.constants';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {JOBS_PERMISSIONS} from '@jobs/_lib/permissions/jobs.permissions';
import {JOBS_INTERVIEWS_PERMISSIONS} from '../permissions/jobs.interviews.permissions';
import {JOBS_OFFERS_PERMISSIONS} from '../permissions/jobs.offers.permissions';
import {JOBS_ONBOARDING_PERMISSIONS} from '../permissions/jobs.onboarding.permissions';
import {JOBS_JOBSEEKER_PERMISSIONS} from '../permissions/jobs.jobseeker.permissions';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {COURSES_PERMISSIONS} from '@graduates/_lib/permissions/courses.permissions';

export const getAdminJobsSideMenuLinks = ({
	t,
	user,
	websiteSettings
}: {
	t: ITranslateFunction;
	user?: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): INavItem[] => {
	if (!user) return [];

	return [
		{
			label: t('budget_vacancies'),
			route: ADMIN_JOBS_ROUTES.BUDGET_VACANCIES,
			routesToActivate: [ADMIN_JOBS_ROUTES.BUDGET_VACANCIES],
			...JOBS_PERMISSIONS.canViewBudgetVacanciesPage({user, websiteSettings})
		},
		{
			label: t('budget_vacancy_approval'),
			route: ADMIN_JOBS_ROUTES.BUDGET_VACANCY_APPROVAL,
			routesToActivate: [ADMIN_JOBS_ROUTES.BUDGET_VACANCY_APPROVAL],
			...JOBS_PERMISSIONS.canViewBudgetVacancyApprovalPage({user, websiteSettings})
		},
		{
			label: t('jobs_requisitions'),
			route: ADMIN_JOBS_ROUTES.JOBS_REQUISITIONS,
			routesToActivate: [ADMIN_JOBS_ROUTES.JOBS_REQUISITIONS],
			...JOBS_PERMISSIONS.canViewJobsRequisitionsPage({user, websiteSettings})
		},
		{
			label: t('published_jobs'),
			route: ADMIN_JOBS_ROUTES.PUBLISHED_JOBS,
			routesToActivate: [ADMIN_JOBS_ROUTES.PUBLISHED_JOBS],
			...JOBS_PERMISSIONS.canViewPublishedJobsPage({user, websiteSettings})
		},
		{
			label: t('courses'),
			route: getRouteWithLocale({
				route: COURSES_ROUTES.LIST
			}),
			routesToActivate: [COURSES_ROUTES.LIST],
			...COURSES_PERMISSIONS.canViewCoursesListPage({user, websiteSettings})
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
			...JOBS_INTERVIEWS_PERMISSIONS.canViewInterviewsPage({user, websiteSettings}),
			subItems: [
				{
					label: t('upcoming_interviews'),
					route: ADMIN_JOBS_ROUTES.INTERVIEWS_UPCOMING,
					routesToActivate: [ADMIN_JOBS_ROUTES.INTERVIEWS_UPCOMING],
					...JOBS_INTERVIEWS_PERMISSIONS.canViewUpcomingInterviewsPage({
						user,
						websiteSettings
					})
				},
				{
					label: t('scheduled_interviews'),
					route: ADMIN_JOBS_ROUTES.INTERVIEWS_SCHEDULED,
					routesToActivate: [ADMIN_JOBS_ROUTES.INTERVIEWS_SCHEDULED],
					...JOBS_INTERVIEWS_PERMISSIONS.canViewScheduledInterviewsPage({
						user,
						websiteSettings
					})
				},
				{
					label: t('suggested_dates_requests'),
					route: ADMIN_JOBS_ROUTES.INTERVIEWS_SUGGESTED_DATES,
					routesToActivate: [ADMIN_JOBS_ROUTES.INTERVIEWS_SUGGESTED_DATES],
					...JOBS_INTERVIEWS_PERMISSIONS.canViewSuggestedDatesRequestsPage({
						user,
						websiteSettings
					})
				},
				{
					label: t('pending_interview_scheduling'),
					route: ADMIN_JOBS_ROUTES.INTERVIEWS_PENDING,
					routesToActivate: [ADMIN_JOBS_ROUTES.INTERVIEWS_PENDING],
					...JOBS_INTERVIEWS_PERMISSIONS.canViewPendingInterviewSchedulingPage({
						user,
						websiteSettings
					})
				},
				{
					label: t('completed_interviews'),
					route: ADMIN_JOBS_ROUTES.INTERVIEWS_COMPLETED,
					routesToActivate: [ADMIN_JOBS_ROUTES.INTERVIEWS_COMPLETED],
					...JOBS_INTERVIEWS_PERMISSIONS.canViewCompletedInterviewsPage({
						user,
						websiteSettings
					})
				}
			]
		},
		{
			label: t('shared_profiles'),
			route: ADMIN_JOBS_ROUTES.SHARED_PROFILES,
			routesToActivate: [],
			...JOBS_ONBOARDING_PERMISSIONS.canViewSharedProfilesPage({user, websiteSettings})
		},
		{
			label: t('shared_offers'),
			route: ADMIN_JOBS_ROUTES.SHARED_OFFERS,
			routesToActivate: [
				ADMIN_JOBS_ROUTES.SHARED_OFFERS,
				ADMIN_JOBS_ROUTES.SHARED_OFFERS_REQUISITIONS,
				ADMIN_JOBS_ROUTES.SHARED_OFFERS_WITH_CANDIDATES
			],
			...JOBS_OFFERS_PERMISSIONS.canViewSharedOffersPage({user, websiteSettings}),
			subItems: [
				{
					label: t('offer_requisitions'),
					route: ADMIN_JOBS_ROUTES.SHARED_OFFERS_REQUISITIONS,
					routesToActivate: [ADMIN_JOBS_ROUTES.SHARED_OFFERS_REQUISITIONS],
					isVisible: true
				},
				{
					label: t('offers_shared_with_candidates'),
					route: ADMIN_JOBS_ROUTES.SHARED_OFFERS_WITH_CANDIDATES,
					routesToActivate: [ADMIN_JOBS_ROUTES.SHARED_OFFERS_WITH_CANDIDATES],
					isVisible: true
				}
			]
		},
		{
			label: t('shared_applicants'),
			route: ADMIN_JOBS_ROUTES.SHARED_APPLICANTS,
			routesToActivate: [
				ADMIN_JOBS_ROUTES.SHARED_APPLICANTS,
				ADMIN_JOBS_ROUTES.SHARED_APPLICANTS_PENDING,
				ADMIN_JOBS_ROUTES.SHARED_APPLICANTS_COMPLETED
			],
			...JOBS_ONBOARDING_PERMISSIONS.canViewSharedApplicantsPage({user, websiteSettings}),
			subItems: [
				{
					label: t('pending_shared_applicants'),
					route: ADMIN_JOBS_ROUTES.SHARED_APPLICANTS_PENDING,
					routesToActivate: [ADMIN_JOBS_ROUTES.SHARED_APPLICANTS_PENDING],
					isVisible: true
				},
				{
					label: t('completed_shared_applicants'),
					route: ADMIN_JOBS_ROUTES.SHARED_APPLICANTS_COMPLETED,
					routesToActivate: [ADMIN_JOBS_ROUTES.SHARED_APPLICANTS_COMPLETED],
					isVisible: true
				}
			]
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
		...JOBS_JOBSEEKER_PERMISSIONS.canViewJobseekerAllJobsPage({
			websiteSettings
		})
	},
	{
		label: t('jobseeker_my_jobs'),
		route: JOBSEEKER_JOB_ROUTES.JOBSEEKER_MY_JOBS,
		routesToActivate: [JOBSEEKER_JOB_ROUTES.JOBSEEKER_MY_JOBS],
		...JOBS_JOBSEEKER_PERMISSIONS.canViewJobseekerMyJobsPage({
			websiteSettings
		})
	},
	{
		label: t('jobseeker_referred_candidates'),
		route: JOBSEEKER_JOB_ROUTES.JOBSEEKER_REFERRED_CANDIDATES,
		routesToActivate: [JOBSEEKER_JOB_ROUTES.JOBSEEKER_REFERRED_CANDIDATES],
		...JOBS_JOBSEEKER_PERMISSIONS.canViewJobseekerReferredCandidatesPage({
			websiteSettings,
			user
		})
	},
	{
		label: t('jobseeker_suggested_jobs'),
		route: JOBSEEKER_JOB_ROUTES.JOBSEEKER_SUGGESTED_JOBS,
		routesToActivate: [JOBSEEKER_JOB_ROUTES.JOBSEEKER_SUGGESTED_JOBS],
		...JOBS_JOBSEEKER_PERMISSIONS.canViewJobseekerSuggestedJobsPage({
			websiteSettings
		})
	}
];
