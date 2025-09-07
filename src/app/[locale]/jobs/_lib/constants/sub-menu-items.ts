import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {ADMIN_JOBS_ROUTES} from './constants';

export const getJobsSideMenuLinks = ({
	t,
	user: _user
}: {
	t: ITranslateFunction;
	user: IUserLightDataWithPermissions;
}): INavItem[] => [
	{
		label: t('budget_vacancies'),
		route: ADMIN_JOBS_ROUTES.BUDGET_VACANCIES,
		routesToActivate: [ADMIN_JOBS_ROUTES.BUDGET_VACANCIES]
	},
	{
		label: t('budget_vacancy_approval'),
		route: ADMIN_JOBS_ROUTES.BUDGET_VACANCY_APPROVAL,
		routesToActivate: [ADMIN_JOBS_ROUTES.BUDGET_VACANCY_APPROVAL]
	},
	{
		label: t('jobs_requisitions'),
		route: ADMIN_JOBS_ROUTES.JOBS_REQUISITIONS,
		routesToActivate: [ADMIN_JOBS_ROUTES.JOBS_REQUISITIONS]
	},
	{
		label: t('published_jobs'),
		route: ADMIN_JOBS_ROUTES.PUBLISHED_JOBS,
		routesToActivate: [ADMIN_JOBS_ROUTES.PUBLISHED_JOBS]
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
			// ADMIN_JOBS_ROUTES.INTERVIEWS_CANCELLED
		],
		subItems: [
			{
				label: t('upcoming_interviews'),
				route: ADMIN_JOBS_ROUTES.INTERVIEWS_UPCOMING,
				routesToActivate: [ADMIN_JOBS_ROUTES.INTERVIEWS_UPCOMING]
			},
			{
				label: t('scheduled_interviews'),
				route: ADMIN_JOBS_ROUTES.INTERVIEWS_SCHEDULED,
				routesToActivate: [ADMIN_JOBS_ROUTES.INTERVIEWS_SCHEDULED]
			},
			{
				label: t('suggested_dates_requests'),
				route: ADMIN_JOBS_ROUTES.INTERVIEWS_SUGGESTED_DATES,
				routesToActivate: [ADMIN_JOBS_ROUTES.INTERVIEWS_SUGGESTED_DATES]
			},
			{
				label: t('pending_interview_scheduling'),
				route: ADMIN_JOBS_ROUTES.INTERVIEWS_PENDING,
				routesToActivate: [ADMIN_JOBS_ROUTES.INTERVIEWS_PENDING]
			},
			{
				label: t('completed_interviews'),
				route: ADMIN_JOBS_ROUTES.INTERVIEWS_COMPLETED,
				routesToActivate: [ADMIN_JOBS_ROUTES.INTERVIEWS_COMPLETED]
			}
		]
	},
	{
		label: t('shared_profiles'),
		route: ADMIN_JOBS_ROUTES.SHARED_PROFILES,
		routesToActivate: [ADMIN_JOBS_ROUTES.SHARED_PROFILES]
	},
	{
		label: t('shared_offers'),
		route: ADMIN_JOBS_ROUTES.SHARED_OFFERS,
		routesToActivate: [
			ADMIN_JOBS_ROUTES.SHARED_OFFERS,
			ADMIN_JOBS_ROUTES.SHARED_OFFERS_REQUISITIONS,
			ADMIN_JOBS_ROUTES.SHARED_OFFERS_WITH_CANDIDATES
		],
		subItems: [
			{
				label: t('offer_requisitions'),
				route: ADMIN_JOBS_ROUTES.SHARED_OFFERS_REQUISITIONS,
				routesToActivate: [ADMIN_JOBS_ROUTES.SHARED_OFFERS_REQUISITIONS]
			},
			{
				label: t('offers_shared_with_candidates'),
				route: ADMIN_JOBS_ROUTES.SHARED_OFFERS_WITH_CANDIDATES,
				routesToActivate: [
					ADMIN_JOBS_ROUTES.SHARED_OFFERS_WITH_CANDIDATES
				]
			}
		]
	},
	{
		label: t('shared_applicants'),
		route: ADMIN_JOBS_ROUTES.SHARED_APPLICANTS,
		routesToActivate: [ADMIN_JOBS_ROUTES.SHARED_APPLICANTS]
	}
];
