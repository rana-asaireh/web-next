import {ROUTES} from '@auth/_lib/constants/constants';
import {JOBS_ROUTES} from '@jobs/_lib/constants/constants';
import {
	IconBrandApplePodcast,
	IconBriefcase,
	IconBuildingSkyscraper,
	IconDashboard,
	IconSettings,
	IconUserSearch
} from '@tabler/icons-react';
import {CANDIDATE_ROUTES} from '@search/_lib/constants/constants';
import {
	EMPLOYEES_SETTINGS_ROUTES,
	JOB_TEMPLATE_SETTINGS_ROUTES,
	LOOKUPS,
	OFFER_SETTINGS_ROUTES,
	SETTINGS_ROUTES
} from '@settings/_lib/constants/constants';
import {
	DASHBOARD_ROUTES,
	ADMIN_DASHBOARD_ROUTES
} from '@dashboard/_lib/constants/constants';
import {
	ADMIN_EMPLOYERS_ROUTES,
	JOBSEEKER_ROUTES
} from '@users/_lib/constants/constants';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {INavItem} from '@core-adapter/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';

export const getNavLinks = ({
	t,
	user
}: {
	t: ITranslateFunction;
	user?: IUserLoginData;
}): INavItem[] => {
	const allowedUserTypes = [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN];
	const allowedUserEmployer = [USER_TYPE.EMPLOYER];

	return [
		{
			label: t('dashboard'),
			icon: IconDashboard,
			route: ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD,
			allowedUserTypes: [USER_TYPE.ADMIN],
			requiredPermissions: [],
			routesToActivate: [
				DASHBOARD_ROUTES.TOP_KEYWORDS_SEARCH(user?.type),
				DASHBOARD_ROUTES.VACANCIES_ANALYTICS_DETAILS(user?.type)
			]
		},
		{
			label: t('dashboard'),
			icon: IconDashboard,
			route: DASHBOARD_ROUTES.DASHBOARD(user?.type),
			requiredPermissions: [USER_PERMISSIONS.VIEW_DASHBOARD],
			allowedUserTypes: allowedUserEmployer,
			routesToActivate: [
				DASHBOARD_ROUTES.TOP_KEYWORDS_SEARCH(user?.type),
				DASHBOARD_ROUTES.VACANCIES_ANALYTICS_DETAILS(user?.type)
			]
		},
		{
			label: t('profile'),
			icon: IconBrandApplePodcast,
			route: ROUTES.EMPLOYER_PROFILE,
			routesToActivate: [ROUTES.EMPLOYER_EDIT_PROFILE],
			allowedUserTypes: allowedUserEmployer,
			requiredPermissions: [USER_PERMISSIONS.VIEW_COMPANY_PROFILE]
		},
		{
			label: t('jobs'),
			icon: IconBriefcase,
			route: JOBS_ROUTES.JOBS_LIST(),
			requiredPermissions: [USER_PERMISSIONS.VIEW_JOBS],
			allowedUserTypes: allowedUserEmployer,
			routesToActivate: [
				JOBS_ROUTES.SUGGESTED_CANDIDATE('[jobId]'),
				JOBS_ROUTES.APPLICATIONS('[jobId]'),
				JOBS_ROUTES.ADD_JOB,
				JOBS_ROUTES.EDIT_JOB,
				JOBS_ROUTES.APPLICATION_HIRING_PROCESS('[jobApplicationId]')
			]
		},
		{
			label: t('candidate_search'),
			icon: IconUserSearch,
			route: CANDIDATE_ROUTES.CANDIDATE_SEARCH,
			requiredPermissions: [USER_PERMISSIONS.SEARCH_CANDIDATES],
			allowedUserTypes: allowedUserTypes,
			routesToActivate: [
				CANDIDATE_ROUTES.CANDIDATE_SEARCH_LIST,
				JOBSEEKER_ROUTES.JOBSEEKER_PROFILE
			]
		},
		// {
		// 	label: t('companies'),
		// 	icon: IconBuildingSkyscraper,
		// 	route: ADMIN_EMPLOYERS_ROUTES.COMPANIES,
		// 	requiredPermissions: [USER_PERMISSIONS.VIEW_EMPLOYERS],
		// 	allowedUserTypes: [USER_TYPE.ADMIN],
		// 	routesToActivate: []
		// },
		{
			label: t('employers'),
			icon: IconBuildingSkyscraper,
			route: ADMIN_EMPLOYERS_ROUTES.ADMIN_EMPLOYERS,
			allowedUserTypes: [USER_TYPE.ADMIN],
			requiredPermissions: [USER_PERMISSIONS.VIEW_EMPLOYERS],
			routesToActivate: [ADMIN_EMPLOYERS_ROUTES.EMPLOYERS_PROFILE]
		},
		{
			label: t('jobs'),
			icon: IconBriefcase,
			route: JOBS_ROUTES.ADMIN_JOBS,
			allowedUserTypes: [USER_TYPE.ADMIN],
			requiredPermissions: [USER_PERMISSIONS.VIEW_EMPLOYERS],
			routesToActivate: []
		},
		// {label: t('algorithmus'), icon: IconRefreshDot},
		// {label: t('challenges'), icon: IconTrophy},
		// {label: t('broadcasted_jobs'), icon: IconSpeakerphone},
		// {label: t('subscriptions'), icon: IconBusinessplan},
		{
			label: t('settings'),
			icon: IconSettings,
			routesToActivate: [
				SETTINGS_ROUTES.SECURITY,
				JOB_TEMPLATE_SETTINGS_ROUTES.JOB_TEMPLATES,
				LOOKUPS.LOCATIONS,
				OFFER_SETTINGS_ROUTES.OFFER_LETTERS,
				SETTINGS_ROUTES.DICTIONARY_SETTINGS,
				EMPLOYEES_SETTINGS_ROUTES.EMPLOYEES
			],
			requiredPermissions: [],
			subItems: [
				{
					label: t('dictionary'),
					route: SETTINGS_ROUTES.DICTIONARY_SETTINGS,
					allowedUserTypes: [USER_TYPE.ADMIN],
					requiredPermissions: [],
					routesToActivate: []
				},
				{
					label: t('password_and_security'),
					route: SETTINGS_ROUTES.SECURITY,
					routesToActivate: []
				},
				// {
				// 	label: t('notification_settings'),
				// 	route: SETTINGS_ROUTES.NOTIFICATION_SETTINGS
				// },
				{
					label: t('employees'),
					route: EMPLOYEES_SETTINGS_ROUTES.EMPLOYEES,
					requiredPermissions: [USER_PERMISSIONS.VIEW_EMPLOYEES],
					allowedUserTypes: allowedUserEmployer,
					routesToActivate: [
						EMPLOYEES_SETTINGS_ROUTES.NEW_EMPLOYEE,
						EMPLOYEES_SETTINGS_ROUTES.EDIT_EMPLOYEE
					]
				},
				{
					label: t('job_templates'),
					route: JOB_TEMPLATE_SETTINGS_ROUTES.JOB_TEMPLATES,
					requiredPermissions: [USER_PERMISSIONS.VIEW_JOB_TEMPLATES],
					allowedUserTypes: allowedUserEmployer,
					routesToActivate: [
						JOB_TEMPLATE_SETTINGS_ROUTES.ADD_JOB_TEMPLATE,
						JOB_TEMPLATE_SETTINGS_ROUTES.EDIT_JOB_TEMPLATE
					]
				},
				{
					label: t('locations'),
					route: LOOKUPS.LOCATIONS,
					routesToActivate: [],
					requiredPermissions: [USER_PERMISSIONS.VIEW_LOCATIONS],
					allowedUserTypes: allowedUserEmployer
				},
				{
					label: t('offer_settings'),
					routesToActivate: [OFFER_SETTINGS_ROUTES.OFFER_LETTERS],
					requiredPermissions: [USER_PERMISSIONS.VIEW_OFFER_LETTERS],
					allowedUserTypes: allowedUserEmployer,
					subItems: [
						{
							label: t('offer_letters'),
							route: OFFER_SETTINGS_ROUTES.OFFER_LETTERS,
							allowedUserTypes: allowedUserEmployer,
							requiredPermissions: [
								USER_PERMISSIONS.VIEW_OFFER_LETTERS
							],
							routesToActivate: [
								OFFER_SETTINGS_ROUTES.ADD_OFFER_LETTER,
								OFFER_SETTINGS_ROUTES.EDIT_OFFER_LETTER
							]
						}
					]
				}
			]
		}
	];
};
