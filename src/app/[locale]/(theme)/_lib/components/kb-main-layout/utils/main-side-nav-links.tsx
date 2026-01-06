import {
	IconArrowsExchange,
	IconBriefcase,
	IconBuilding,
	IconCashEdit,
	IconDashboard,
	IconFilePencil,
	IconFolder,
	IconHexagonMinus2,
	IconLogin2,
	IconMessageCircle,
	IconSchool,
	IconSettings,
	IconSettings2,
	IconTool,
	IconUser,
	IconWorld
} from '@tabler/icons-react';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {DASHBOARD_PERMISSIONS} from '@dashboard/_lib/permissions/dashboard.permissions';
import {JOBS_PERMISSIONS} from '@jobs/_lib/permissions/jobs.permissions';
import {AGENCY_PERMISSIONS} from '@agency/_lib/permissions/agency.permissions';
import {CAREER_FAIR_EVENTS_PERMISSIONS} from '@career/_lib/permissions/career-fair-events.permissions';
import {MULTI_EMPLOYER_PERMISSIONS} from '@multi-employer/_lib/permissions/multi-employer.permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {CANDIDATE_SEARCH_PERMISSIONS} from '@search/_lib/permissions/search.permissions';
import {FOLDERS_PERMISSIONS} from '@folders/_lib/permissions/folder.permissions';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/routes.constants';
import {AGENCY_ROUTES} from '@agency/_lib/constants/routes.constants';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';
import {DASHBOARD_ROUTES, ADMIN_DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {FOLDER_ROUTES} from '@folders/_lib/constants/routes.constants';
import {CANDIDATE_ROUTES} from '@search/_lib/constants/routes.constants';
import {
	JOBSEEKER_SETTINGS_ROUTES,
	ADMIN_SETTINGS_ROUTES,
	SETTINGS_ROUTES,
	VISA_MANAGEMENT_SETTINGS_ROUTES,
	EXPORTABLE_FIELDS_ROUTES,
	JOB_VACANCY_REQUISITION_ROUTES,
	OFFER_SETTINGS_ROUTES
} from '@settings/_lib/constants/routes.constants';
import {
	SYSTEM_USER_ROUTES,
	FORM_BUILDER_ROUTES,
	SYSTEM_USER_CUSTOMIZATION_ROUTES
} from '@system-admin/_lib/constants/routes.constants';
import {JOBS_ROUTES, JOBSEEKER_JOB_ROUTES, ADMIN_JOBS_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {USER_JOBSEEKER_PERMISSIONS} from '@users/_lib/permissions/user.jobseeker.permissions';
import {ADMIN_SETTINGS_PERMISSIONS} from '@settings/_lib/permissions/settings.permissions';
import {USER_AGENCY_PERMISSIONS} from '@users/_lib/permissions/user.agency.permissions';
import {SYSTEM_ADMIN_PERMISSIONS} from '@system-admin/_lib/permissions/system-admin.permissions';
import {LOOKUPS_VALUES_ROUTES} from '@settings/_lib/constants/lookups.routes.contstants';
import {getSettingsSideMenuLinks} from '@settings/_lib/constants/sub-menu-items';
import {hasPermissions, hasRoles} from '@users/_lib/utils/user-permissions';

export const getMainSideNavLinks = ({
	t,
	user,
	websiteSettings
}: {
	t: ITranslateFunction;
	user?: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): INavItem[] => {
	// The item will be displayed if any of the following conditions are true:
	// - The current userType is included in allowedUserTypes
	// - The current user's permissions satisfy requiredPermissions
	// - The current user's roles satisfy requiredRoles
	// - isVisible is set to true
	if (!user) return [];

	return [
		...mainSideNavLinkAdminUser({t, websiteSettings, user: user!}),
		...mainSideNavLinkJobSeekerUser({t, websiteSettings}),
		...mainSideNavLinksSystemUser({t}),
		...mainSideNavLinkAgencyUser({t, user})
	];
};

const isSettingsItemAccessibleForUser = ({item, user}: {item: INavItem; user: IUserFullData}): boolean => {
	const {requiredPermissions, requiredRoles, allowedUserTypes, isVisible} = item;

	if (isVisible) {
		return true;
	}

	const hasPermissionsConstraint = Array.isArray(requiredPermissions) && requiredPermissions.length > 0;
	const hasRolesConstraint = Array.isArray(requiredRoles) && requiredRoles.length > 0;
	const hasUserTypesConstraint = Array.isArray(allowedUserTypes) && allowedUserTypes.length > 0;

	const userPermissions = user.permissions ?? [];

	const isAllowedPermission = hasPermissionsConstraint
		? hasPermissions({
			requiredPermissions: requiredPermissions!,
			userPermissions
		})
		: false;

	const isAllowedRole = hasRolesConstraint
		? hasRoles({
			requiredRoles: requiredRoles!,
			userRoles: user.roles
		})
		: false;

	const isAllowedUserType = hasUserTypesConstraint
		? allowedUserTypes!.includes(user.type as unknown as string)
		: false;

	return isAllowedPermission || isAllowedRole || isAllowedUserType;
};

const flattenNavItems = ({items, user}: {items: INavItem[]; user: IUserFullData}): INavItem[] => {
	const flattened: INavItem[] = [];

	for (const item of items) {
		if (isSettingsItemAccessibleForUser({item, user})) {
			flattened.push(item);
			if (item.subItems && item.subItems.length > 0) {
				flattened.push(...flattenNavItems({items: item.subItems, user}));
			}
		}
	}

	return flattened;
};

const findFirstAccessibleRoute = ({items, user}: {items: INavItem[]; user: IUserFullData}): string | undefined => {
	const flattenedItems = flattenNavItems({items, user});

	for (const item of flattenedItems) {
		if (item.route) {
			return item.route;
		}
	}

	return undefined;
};

const getFirstAccessibleSettingsRoute = ({
	t,
	user,
	websiteSettings
}: {
	t: ITranslateFunction;
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): string | undefined => {
	const settingsItems = getSettingsSideMenuLinks({
		t,
		user,
		websiteSettings
	});
	const result = findFirstAccessibleRoute({
		items: settingsItems,
		user
	});

	return result;
};

export const mainSideNavLinksSystemUser = ({t}: {t: ITranslateFunction}): INavItem[] => {
	return [
		{
			label: t('website_settings'),
			icon: IconTool,
			route: SYSTEM_USER_ROUTES.WEBSITE_SETTINGS,
			...SYSTEM_ADMIN_PERMISSIONS.canViewWebsiteSettingsTab(),
			routesToActivate: []
		},
		{
			label: t('technical_support'),
			icon: IconHexagonMinus2,
			route: SYSTEM_USER_ROUTES.TECHNICAL_SUPPORT,
			...SYSTEM_ADMIN_PERMISSIONS.canViewTechnicalSupportTab(),
			routesToActivate: []
		},
		{
			label: t('currency_exchange'),
			icon: IconArrowsExchange,
			route: SYSTEM_USER_ROUTES.CURRENCY_RATE,
			...SYSTEM_ADMIN_PERMISSIONS.canViewCurrencyRateTab(),
			routesToActivate: []
		},
		{
			label: t('edit_landing_page'),
			icon: IconFilePencil,
			route: SYSTEM_USER_ROUTES.EDIT_LANDING_PAGE,
			...SYSTEM_ADMIN_PERMISSIONS.canViewEditLandingPageTab(),
			routesToActivate: []
		},
		{
			label: t('sms_settings'),
			icon: IconMessageCircle,
			route: SYSTEM_USER_ROUTES.SMS_SETTINGS,
			...SYSTEM_ADMIN_PERMISSIONS.canViewSmsSettingsTab(),
			routesToActivate: []
		},
		{
			label: t('login_providers'),
			icon: IconLogin2,
			route: SYSTEM_USER_ROUTES.LOGIN_PROVIDERS,
			...SYSTEM_ADMIN_PERMISSIONS.canViewLoginProvidersTab(),
			routesToActivate: []
		},
		{
			label: t('form_builder'),
			icon: IconCashEdit,
			route: SYSTEM_USER_ROUTES.FORM_BUILDER,
			...SYSTEM_ADMIN_PERMISSIONS.canViewFormBuilderTab(),
			routesToActivate: [
				FORM_BUILDER_ROUTES.FIELDS_BUILDER,
				FORM_BUILDER_ROUTES.FORM_REGISTRATION,
				FORM_BUILDER_ROUTES.CATEGORIES
			]
		},
		{
			label: t('languages'),
			icon: IconWorld,
			route: SYSTEM_USER_ROUTES.LANGUAGES,
			...SYSTEM_ADMIN_PERMISSIONS.canViewLanguagesTab(),
			routesToActivate: []
		},
		{
			label: t('customization'),
			icon: IconSettings2,
			route: SYSTEM_USER_CUSTOMIZATION_ROUTES.ALL_JOBS,
			...SYSTEM_ADMIN_PERMISSIONS.canViewCustomizationTab(),
			routesToActivate: [
				SYSTEM_USER_CUSTOMIZATION_ROUTES.ALL_JOBS,
				SYSTEM_USER_CUSTOMIZATION_ROUTES.ADD_JOB,
				SYSTEM_USER_CUSTOMIZATION_ROUTES.CV_CUSTOMIZATION
			]
		}
	];
};

export const mainSideNavLinkAgencyUser = ({t, user}: {t: ITranslateFunction; user?: IUserFullData}): INavItem[] => {
	return [
		{
			label: t('agency_profile'),
			route: AGENCY_ROUTES.AGENCY_SHARED_JOBS(user?._id || ''),
			routesToActivate: [],
			icon: IconUser,
			...USER_AGENCY_PERMISSIONS.canViewAgencyTab()
		}
	];
};

export const mainSideNavLinkJobSeekerUser = ({
	t,
	websiteSettings
}: {
	t: ITranslateFunction;
	websiteSettings?: IWebsiteSettings;
}): INavItem[] => {
	return [
		{
			label: t('profile'),
			icon: IconUser,
			route: JOBSEEKER_ROUTES.JOBSEEKER_PROFILE,
			...USER_JOBSEEKER_PERMISSIONS.canViewJobseekerProfilePage(),
			routesToActivate: []
		},
		{
			label: t('jobs'),
			icon: IconBriefcase,
			...USER_JOBSEEKER_PERMISSIONS.canViewJobseekerJobsPage(),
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
			...USER_JOBSEEKER_PERMISSIONS.canViewJobseekerSettingsPage(),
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
		}
	];
};

export const mainSideNavLinkAdminUser = ({
	t,
	websiteSettings,
	user
}: {
	t: ITranslateFunction;
	websiteSettings?: IWebsiteSettings;
	user: IUserFullData;
}): INavItem[] => {
	return [
		{
			label: t('dashboard'),
			icon: IconDashboard,
			route: DASHBOARD_ROUTES.DASHBOARD(user),
			...DASHBOARD_PERMISSIONS.canViewDashboardPage(user),
			routesToActivate: [
				ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_ANALYTICS,
				ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_CANDIDATE_ANALYTICS,
				ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_REQUISITIONS
			]
		},
		{
			label: t('jobs'),
			icon: IconBriefcase,
			route: JOBS_ROUTES.JOBS(user),
			...JOBS_PERMISSIONS.canViewJobsPage({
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
			label: t('folders'),
			icon: IconFolder,
			route: FOLDER_ROUTES.FOLDER_LIST,
			routesToActivate: [],
			...FOLDERS_PERMISSIONS.canViewFolderPage()
		},
		{
			label: t('agencies'),
			icon: IconBuilding,
			route: AGENCY_ROUTES.AGENCY_LIST,
			routesToActivate: [AGENCY_ROUTES.AGENCY_APPLICATIONS_DETAILS],
			...AGENCY_PERMISSIONS.canViewAgencyPage({
				user,
				websiteSettings
			})
		},
		{
			label: t('candidate_search'),
			icon: IconUser,
			route: CANDIDATE_ROUTES.CANDIDATE_SEARCH,
			...CANDIDATE_SEARCH_PERMISSIONS.canViewCandidateSearchPage(),
			routesToActivate: []
		},
		{
			label: t('career_fair_events'),
			route: CAREER_FAIR_EVENTS_ROUTES.CAREER_FAIR_EVENTS_LIST,
			icon: IconSchool,
			...CAREER_FAIR_EVENTS_PERMISSIONS.canViewCareerFairEventsPage({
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
			...MULTI_EMPLOYER_PERMISSIONS.canViewMultiEmployerCompanyPage({
				user
			}),
			routesToActivate: []
		},
		{
			label: t('settings'),
			icon: IconSettings,
			route: getFirstAccessibleSettingsRoute({
				t,
				user,
				websiteSettings
			}),
			routesToActivate: [
				SETTINGS_ROUTES.SECURITY,
				SETTINGS_ROUTES.DICTIONARY_SETTINGS,
				SETTINGS_ROUTES.AUDIT_LOG_SETTINGS,
				SETTINGS_ROUTES.AUDIT_LOG_SECURITY_SETTINGS,
				ADMIN_SETTINGS_ROUTES.REMINDERS,
				SETTINGS_ROUTES.USER_ROLES,
				ADMIN_SETTINGS_ROUTES.REMINDERS,
				ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_LIST,
				ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_CREATE,
				JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION,
				ADMIN_SETTINGS_ROUTES.INVIEWS,
				ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_UPDATE,
				ADMIN_SETTINGS_ROUTES.BANNED_CANDIDATES,
				SETTINGS_ROUTES.USER_ROLES_CREATE,
				SETTINGS_ROUTES.USER_ROLES_UPDATE,
				LOOKUPS_VALUES_ROUTES.JOB_SEEKER,
				LOOKUPS_VALUES_ROUTES.JOB_POST,
				LOOKUPS_VALUES_ROUTES.MULTI_EMPLOYER,
				`${LOOKUPS_VALUES_ROUTES.JOB_POST}/[*]`,
				`${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/[*]`,
				VISA_MANAGEMENT_SETTINGS_ROUTES.VISA_MANAGEMENT,
				VISA_MANAGEMENT_SETTINGS_ROUTES.CREATE_VISA,
				VISA_MANAGEMENT_SETTINGS_ROUTES.UPDATE_VISA,
				ADMIN_SETTINGS_ROUTES.EXPORTABLE_FIELDS,
				EXPORTABLE_FIELDS_ROUTES.JOB_POST,
				EXPORTABLE_FIELDS_ROUTES.JOB_APPLICATION,
				ADMIN_SETTINGS_ROUTES.SORTING_CRITERIA,
				OFFER_SETTINGS_ROUTES.OFFER_REQUISITION,
				OFFER_SETTINGS_ROUTES.OFFER_REQUISITION_TYPE
			],
			...ADMIN_SETTINGS_PERMISSIONS.canViewAdminSettingsPage(),
			requiredPermissions: []
		}
	];
};
