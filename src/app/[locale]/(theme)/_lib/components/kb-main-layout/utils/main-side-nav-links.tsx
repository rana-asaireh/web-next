import {
	ADMIN_JOBS_ROUTES,
	JOBS_ROUTES,
	JOBSEEKER_JOB_ROUTES
} from '@jobs/_lib/constants/constants';
import {
	IconBriefcase,
	IconBuilding,
	IconDashboard,
	IconFolder,
	IconSchool,
	IconSettings,
	IconUser
} from '@tabler/icons-react';
import {CANDIDATE_ROUTES} from '@search/_lib/constants/constants';
import {
	ADMIN_SETTINGS_ROUTES,
	JOBSEEKER_SETTINGS_ROUTES,
	SETTINGS_ROUTES,
	USERS_SETTINGS_ROUTES
} from '@settings/_lib/constants/constants';
import {
	ADMIN_DASHBOARD_ROUTES,
	DASHBOARD_ROUTES
} from '@dashboard/_lib/constants/constants';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import {FOLDER_ROUTES} from '@folders/_lib/constants/constant';
import {AGENCY_ROUTES} from '@agency/_lib/constants/constant';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/constant';
import {DASHBOARD_PERMISSIONS} from '@dashboard/_lib/permissions/dashboard.permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/constants';
import {JOBS_PERMISSIONS} from '@jobs/_lib/permissions/jobs.permissions';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {AGENCY_PERMISSIONS} from '@agency/_lib/permissions/agency.permissions';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';
import {CAREER_FAIR_EVENTS_PERMISSIONS} from '@career/_lib/permissions/career-fair-events.permissions';
import {MULTI_EMPLOYER_PERMISSIONS} from '@multi-employer/_lib/permissions/multi-employer.permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const getMainSideNavLinks = ({
	t,
	user,
	websiteSettings
}: {
	t: ITranslateFunction;
	user: IUserLoginData;
	websiteSettings?: IWebsiteSettings;
}): INavItem[] => {
	// The item will be displayed if any of the following conditions are true:
	// - The current userType is included in allowedUserTypes
	// - The current user's permissions satisfy requiredPermissions
	// - The current user's roles satisfy requiredRoles
	// - isVisible is set to true

	return [
		{
			label: t('dashboard'),
			icon: IconDashboard,
			route: DASHBOARD_ROUTES.DASHBOARD(user as IUserLoginData),
			requiredPermissions:
				DASHBOARD_PERMISSIONS.VIEW_DASHBOARD_PAGE_PERMISSIONS,
			isVisible: DASHBOARD_PERMISSIONS.IS_VIEW_DASHBOARD_PAGE({
				user
			}),
			routesToActivate: [
				ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_ANALYTICS,
				ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_CANDIDATE_ANALYTICS,
				ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_REQUISITIONS
			]
		},
		{
			label: t('jobs'),
			icon: IconBriefcase,
			route: JOBS_ROUTES.JOBS(user as IUserLoginData),
			requiredPermissions: JOBS_PERMISSIONS.VIEW_JOBS_PAGE_PERMISSIONS,
			isVisible: JOBS_PERMISSIONS.IS_VIEW_JOBS_PAGE({
				user
			}),
			routesToActivate: [
				ADMIN_JOBS_ROUTES.BUDGET_VACANCIES,
				ADMIN_JOBS_ROUTES.BUDGET_VACANCY_APPROVAL,
				ADMIN_JOBS_ROUTES.JOBS_REQUISITIONS,
				ADMIN_JOBS_ROUTES.PUBLISHED_JOBS,
				ADMIN_JOBS_ROUTES.INTERVIEWS,
				ADMIN_JOBS_ROUTES.INTERVIEWS_UPCOMING,
				ADMIN_JOBS_ROUTES.INTERVIEWS_COMPLETED,
				ADMIN_JOBS_ROUTES.INTERVIEWS_SCHEDULED,
				ADMIN_JOBS_ROUTES.INTERVIEWS_PENDING,
				ADMIN_JOBS_ROUTES.INTERVIEWS_SUGGESTED_DATES,
				ADMIN_JOBS_ROUTES.DETAILS,
				ADMIN_JOBS_ROUTES.SHARED_PROFILES,
				ADMIN_JOBS_ROUTES.SHARED_OFFERS,
				ADMIN_JOBS_ROUTES.SHARED_OFFERS_REQUISITIONS,
				ADMIN_JOBS_ROUTES.SHARED_OFFERS_WITH_CANDIDATES,
				ADMIN_JOBS_ROUTES.SHARED_APPLICANTS,
				AGENCY_ROUTES.AGENCY_APPLICATIONS_DETAILS
			]
		},
		{
			label: t('profile'),
			icon: IconUser,
			route: JOBSEEKER_ROUTES.JOBSEEKER_PROFILE,
			allowedUserTypes: [USER_TYPE.JOBSEEKER],
			routesToActivate: []
		},
		{
			label: t('jobs'),
			icon: IconBriefcase,
			allowedUserTypes: [USER_TYPE.JOBSEEKER],
			route: JOBS_ROUTES.JOBSEEKER_JOBS(websiteSettings),
			routesToActivate: [
				JOBSEEKER_JOB_ROUTES.JOBSEEKER_ALL_JOBS,
				JOBSEEKER_JOB_ROUTES.JOBSEEKER_MY_JOBS,
				JOBSEEKER_JOB_ROUTES.JOBSEEKER_REFERRED_CANDIDATES,
				JOBSEEKER_JOB_ROUTES.JOBSEEKER_SUGGESTED_JOBS
			]
		},
		{
			label: t('settings'),
			icon: IconSettings,
			allowedUserTypes: [USER_TYPE.JOBSEEKER],
			route: JOBSEEKER_SETTINGS_ROUTES.CHANGE_PASSWORD,
			routesToActivate: [
				JOBSEEKER_SETTINGS_ROUTES.CHANGE_PASSWORD,
				JOBSEEKER_SETTINGS_ROUTES.CHANGE_PROFILE_PICTURE,
				JOBSEEKER_SETTINGS_ROUTES.CHANGE_SECURITY_SETTINGS,
				JOBSEEKER_SETTINGS_ROUTES.CHANGE_PRIVACY_SETTINGS,
				JOBSEEKER_SETTINGS_ROUTES.CHANGE_INTEGRATION_SETTINGS,
				JOBSEEKER_SETTINGS_ROUTES.UPDATE_EMPLOYER_PROFILE,
				JOBSEEKER_SETTINGS_ROUTES.LOGIN_ACTIVITY
			]
		},
		{
			label: t('folders'),
			icon: IconFolder,
			route: FOLDER_ROUTES.FOLDER_LIST,
			requiredPermissions: [USER_PERMISSIONS.FOLDERS_LIST],
			routesToActivate: []
		},
		{
			label: t('agencies'),
			icon: IconBuilding,
			route: AGENCY_ROUTES.AGENCY_LIST,
			routesToActivate: [AGENCY_ROUTES.AGENCY_APPLICATIONS_DETAILS],
			isVisible: AGENCY_PERMISSIONS.IS_VIEW_AGENCY_PAGE({
				user,
				websiteSettings
			})
		},
		{
			label: t('candidate_search'),
			icon: IconUser,
			route: CANDIDATE_ROUTES.CANDIDATE_SEARCH,
			requiredPermissions: [USER_PERMISSIONS.CANDIDATE_SEARCH_LIST],
			requiredRoles: [FIXED_ROLES_KEYS.RECRUITER.key],
			routesToActivate: []
		},
		{
			label: t('career_fair_events'),
			route: CAREER_FAIR_EVENTS_ROUTES.CAREER_FAIR_EVENTS_LIST,
			icon: IconSchool,
			isVisible:
				CAREER_FAIR_EVENTS_PERMISSIONS.IS_VIEW_CAREER_FAIR_EVENTS_PAGE({
					user,
					websiteSettings
				}),
			routesToActivate: []
		},
		{
			label: t('multi-employer'),
			route: ADMIN_SETTINGS_ROUTES.ADMIN_USERS({
				websiteSettings,
				permissions: user?.permissions || []
			}),
			icon: IconBuilding,
			isVisible:
				MULTI_EMPLOYER_PERMISSIONS.IS_VIEW_MULTI_EMPLOYER_COMPANY_PAGE({
					user
				}),
			routesToActivate: []
		},
		{
			label: t('settings'),
			icon: IconSettings,
			route: USERS_SETTINGS_ROUTES.USERS,
			routesToActivate: [SETTINGS_ROUTES.SECURITY],
			allowedUserTypes: [USER_TYPE.ADMIN],
			requiredPermissions: []
		},
		...mainSideNavLinksSystemUser({t, user}),
		...mainSideNavLinkAgencyUser({t, user})
	];
};

//TODO: to be filled later
export const mainSideNavLinksSystemUser = ({
	t: _t,
	user: _user
}: {
	t: ITranslateFunction;
	user: IUserLoginData;
}): INavItem[] => {
	return [];
};

export const mainSideNavLinkAgencyUser = ({
	t,
	user
}: {
	t: ITranslateFunction;
	user: IUserLoginData;
}): INavItem[] => {
	return [
		{
			label: t('agency_profile'),
			route: AGENCY_ROUTES.AGENCY_SHARED_JOBS(user?._id || ''),
			routesToActivate: [],
			icon: IconUser,
			allowedUserTypes: [USER_TYPE.AGENCY]
		}
	];
};
