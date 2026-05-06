/* eslint-disable max-lines */
import {
	IconArrowsExchange,
	IconBriefcase,
	IconBuilding,
	IconCashEdit,
	IconDashboard,
	IconFilePencil,
	IconFolder,
	IconHexagonMinus2,
	IconListDetails,
	IconLogin2,
	IconMessageCircle,
	IconSchool,
	IconSettings,
	IconSettings2,
	IconTool,
	IconCalendarCancel,
	IconUser,
	IconWorld,
	IconLayoutRows,
	IconMail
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
	OFFER_SETTINGS_ROUTES,
	SETTINGS_STAGES_ROUTES,
	EVALUATION_FORM_ROUTES,
	USERS_SETTINGS_ROUTES,
	ORG_STRUCTURE_SETTINGS_ROUTES,
	BENEFITS_AND_DEDUCTIONS_ROUTES,
	HIRING_PROGRAM_ROUTES,
	SETTINGS_SURVEY_BUILDER_ROUTES,
	INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES,
	INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES,
	THEME_SETTINGS_ROUTES,
	QUESTION_BUILDER_ROUTES,
	JOB_EXTRA_FIELDS_ROUTES,
	ASSESSMENT_BUILDER_ROUTES,
	PAYMENT_GATEWAY_ROUTES
} from '@settings/_lib/constants/routes.constants';
import {
	SYSTEM_ADMIN_ROUTES,
	FORM_BUILDER_ROUTES,
	SYSTEM_ADMIN_CUSTOMIZATION_ROUTES
} from '@system-admin/_lib/constants/routes.constants';
import {
	JOBS_ROUTES,
	JOBSEEKER_JOB_ROUTES,
	ADMIN_JOBS_ROUTES,
	COURSES_ROUTES,
	JOB_TEMPLATES_ROUTES
} from '@jobs/_lib/constants/routes.constants';
import {USER_JOBSEEKER_PERMISSIONS} from '@users/_lib/permissions/user.jobseeker.permissions';
import {USER_AGENCY_PERMISSIONS} from '@users/_lib/permissions/user.agency.permissions';
import {SYSTEM_ADMIN_PERMISSIONS} from '@system-admin/_lib/permissions/system-admin.permissions';
import {LOOKUPS_VALUES_ROUTES} from '@settings/_lib/constants/lookups.routes.contstants';
import {MULTI_EMPLOYER_ROUTES} from '@multi-employer/_lib/constants/routes.constants';
import {GRADUATE_SEARCH_PERMISSIONS} from '@graduates/_lib/permissions/graduates.permissions';
import {GRADUATES_ROUTES} from '@graduates/_lib/constants/routes.constants';
import {ADMIN_SETTINGS_PERMISSIONS} from '@settings/_lib/permissions/settings.permissions';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {COMPANIES_ROUTES} from '@company/_lib/constants/routes.constants';
import {ALERT_TEMPLATES_ROUTES} from '@settings/_lib/constants/alert-templates.constant';
import {CANDIDATES_SEARCH_PERMISSIONS} from '@search/_lib/permissions/search.permissions';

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
		...mainSideNavLinkJobSeekerUser({t, websiteSettings, user: user!}),
		...mainSideNavLinksSystemUser({t, user}),
		...mainSideNavLinkAgencyUser({t, user})
	];
};
export const mainSideNavLinksSystemUser = ({t, user}: {t: ITranslateFunction; user: IUserFullData}): INavItem[] => {
	return [
		{
			label: t('website_settings'),
			icon: IconTool,
			route: SYSTEM_ADMIN_ROUTES.WEBSITE_SETTINGS,
			...SYSTEM_ADMIN_PERMISSIONS.canViewWebsiteSettingsPage({user}),
			routesToActivate: []
		},
		{
			label: t('technical_support'),
			icon: IconHexagonMinus2,
			route: getRouteWithLocale({route: SYSTEM_ADMIN_ROUTES.TECHNICAL_SUPPORT}),
			...SYSTEM_ADMIN_PERMISSIONS.canViewTechnicalSupportTab({user}),
			routesToActivate: [SYSTEM_ADMIN_ROUTES.TECHNICAL_SUPPORT]
		},
		{
			label: t('screen_visibility'),
			icon: IconLayoutRows,
			route: getRouteWithLocale({
				route: SYSTEM_ADMIN_ROUTES.SCREEN_VISIBILITY
			}),
			...SYSTEM_ADMIN_PERMISSIONS.canViewScreenVisibilityTab({user}),
			routesToActivate: []
		},
		{
			label: t('currency_exchange'),
			icon: IconArrowsExchange,
			route: getRouteWithLocale({route: SYSTEM_ADMIN_ROUTES.CURRENCY_RATES}),
			...SYSTEM_ADMIN_PERMISSIONS.canViewCurrencyRateTab({user}),
			routesToActivate: [SYSTEM_ADMIN_ROUTES.CURRENCY_RATES]
		},
		{
			label: t('edit_landing_page'),
			icon: IconFilePencil,
			route: SYSTEM_ADMIN_ROUTES.EDIT_LANDING_PAGE,
			...SYSTEM_ADMIN_PERMISSIONS.canViewEditLandingPageTab(),
			routesToActivate: []
		},
		{
			label: t('sms_settings'),
			icon: IconMessageCircle,
			route: getRouteWithLocale({route: SYSTEM_ADMIN_ROUTES.SMS_SETTINGS}),
			...SYSTEM_ADMIN_PERMISSIONS.canViewSmsSettingsTab({user}),
			routesToActivate: [SYSTEM_ADMIN_ROUTES.SMS_SETTINGS]
		},
		{
			label: t('login_settings'),
			icon: IconLogin2,
			route: SYSTEM_ADMIN_ROUTES.LOGIN_SETTINGS,
			...SYSTEM_ADMIN_PERMISSIONS.canViewLoginProvidersTab(),
			routesToActivate: []
		},
		{
			label: t('form_builder'),
			icon: IconCashEdit,
			route: SYSTEM_ADMIN_ROUTES.FORM_BUILDER,
			...SYSTEM_ADMIN_PERMISSIONS.canViewFormBuilderPage({user}),
			routesToActivate: [
				FORM_BUILDER_ROUTES.FIELDS_BUILDER,
				FORM_BUILDER_ROUTES.FORM_REGISTRATION,
				FORM_BUILDER_ROUTES.CATEGORIES
			]
		},
		{
			label: t('languages'),
			icon: IconWorld,
			route: getRouteWithLocale({
				route: SYSTEM_ADMIN_ROUTES.LANGUAGES
			}),
			...SYSTEM_ADMIN_PERMISSIONS.canViewLanguagesTab(),
			routesToActivate: [SYSTEM_ADMIN_ROUTES.LANGUAGES]
		},
		{
			label: t('email_log'),
			icon: IconMail,
			route: getRouteWithLocale({route: SYSTEM_ADMIN_ROUTES.EMAIL_LOG}),
			...SYSTEM_ADMIN_PERMISSIONS.canViewEmailLogPage({user}),
			routesToActivate: [SYSTEM_ADMIN_ROUTES.EMAIL_LOG]
		},
		{
			label: t('subscription_expiry'),
			icon: IconCalendarCancel,
			route: getRouteWithLocale({
				route: SYSTEM_ADMIN_ROUTES.SUBSCRIPTION_EXPIRY
			}),
			...SYSTEM_ADMIN_PERMISSIONS.canViewSubscriptionExpiry(),
			routesToActivate: [SYSTEM_ADMIN_ROUTES.SUBSCRIPTION_EXPIRY]
		},
		{
			label: t('customization'),
			icon: IconSettings2,
			route: getRouteWithLocale({
				route: SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.ALL_JOB
			}),
			...SYSTEM_ADMIN_PERMISSIONS.canViewCustomizationTab({user}),
			routesToActivate: [
				SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.ALL_JOB,
				SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.MY_JOB,
				SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.ADD_JOB,
				SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.CV_CUSTOMIZATION
			]
		}
	];
};

export const mainSideNavLinkAgencyUser = ({t, user}: {t: ITranslateFunction; user?: IUserFullData}): INavItem[] => {
	return [
		{
			label: t('agency_profile'),
			route: getRouteWithLocale({
				route: AGENCY_ROUTES.AGENCY_DETAILS_SHARED_JOBS.replace('[agencyId]', user?._id || '')
			}),
			routesToActivate: [
				AGENCY_ROUTES.UPLOADED_JOB_APPLICATION,
				AGENCY_ROUTES.UPLOADED_JOB_APPLICATION_AGENCY_CANDIDATES,
				AGENCY_ROUTES.AGENCY_SHARED_DOCUMENTS,
				AGENCY_ROUTES.AGENCY_EMPLOYEES,
				AGENCY_ROUTES.AGENCY_DETAILS_SHARED_JOBS,
				AGENCY_ROUTES.AGENCY_PENDING_APPLICATIONS
			],
			icon: IconUser,
			...USER_AGENCY_PERMISSIONS.canViewAgencyTab()
		}
	];
};

export const mainSideNavLinkJobSeekerUser = ({
	t,
	user,
	websiteSettings
}: {
	t: ITranslateFunction;
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): INavItem[] => {
	return [
		{
			label: t('profile'),
			icon: IconUser,
			route: JOBSEEKER_ROUTES.PROFILE,
			...USER_JOBSEEKER_PERMISSIONS.canViewJobseekerProfilePage(),
			routesToActivate: []
		},
		{
			label: t('jobs'),
			icon: IconBriefcase,
			...USER_JOBSEEKER_PERMISSIONS.canViewJobseekerJobsPage({user, websiteSettings}),
			route: JOBS_ROUTES.JOBSEEKER_JOBS(websiteSettings),
			routesToActivate: [
				JOBSEEKER_JOB_ROUTES.JOBSEEKER_ALL_JOBS,
				JOBSEEKER_JOB_ROUTES.JOBSEEKER_MY_JOBS,
				JOBSEEKER_JOB_ROUTES.JOBSEEKER_REFERRED_CANDIDATES,
				JOBSEEKER_JOB_ROUTES.JOBSEEKER_SUGGESTED_JOBS
			]
		},
		{
			label: t('courses'),
			icon: IconListDetails,
			route: JOBSEEKER_ROUTES.ALL_COURSES,
			...USER_JOBSEEKER_PERMISSIONS.canViewJobseekerAllCoursesPage({user, websiteSettings}),
			routesToActivate: [JOBSEEKER_ROUTES.ALL_COURSES, JOBSEEKER_ROUTES.MY_COURSES]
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
				JOBSEEKER_SETTINGS_ROUTES.LOGIN_ACTIVITY,
				SETTINGS_STAGES_ROUTES.STAGE_TEMPLATES_LIST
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
			route: getRouteWithLocale({route: DASHBOARD_ROUTES.DASHBOARD(user, websiteSettings)}),
			isVisible: DASHBOARD_PERMISSIONS.canViewDashboardPage(user, websiteSettings).isVisible,
			routesToActivate: [
				ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_ANALYTICS,
				ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_CANDIDATE_ANALYTICS,
				ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_REQUISITIONS
			]
		},
		{
			label: t('jobs'),
			icon: IconBriefcase,
			route: JOBS_ROUTES.JOBS({t, user, websiteSettings}),
			isVisible: JOBS_PERMISSIONS.canViewJobsPage({
				t,
				user,
				websiteSettings
			}).isVisible,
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
				AGENCY_ROUTES.AGENCY_APPLICATIONS_DETAILS,
				COURSES_ROUTES.LIST,
				COURSES_ROUTES.CREATE,
				COURSES_ROUTES.UPDATE()
			]
		},
		{
			label: t('folders'),
			icon: IconFolder,
			route: getRouteWithLocale({route: FOLDER_ROUTES.FOLDER_LIST}),
			routesToActivate: [FOLDER_ROUTES.FOLDER_LIST],
			isVisible: FOLDERS_PERMISSIONS.canViewFoldersPage({websiteSettings, user}).isVisible
		},
		{
			label: t('agencies'),
			icon: IconBuilding,
			route: getRouteWithLocale({
				route: AGENCY_ROUTES.AGENCY_LIST
			}),
			routesToActivate: [
				AGENCY_ROUTES.AGENCY_LIST,
				AGENCY_ROUTES.AGENCY_APPLICATIONS_DETAILS,
				AGENCY_ROUTES.AGENCY_DETAILS_SHARED_JOBS,
				AGENCY_ROUTES.UPLOADED_JOB_APPLICATION,
				AGENCY_ROUTES.UPLOADED_JOB_APPLICATION_AGENCY_CANDIDATES,
				AGENCY_ROUTES.AGENCY_SHARED_DOCUMENTS,
				AGENCY_ROUTES.AGENCY_PENDING_APPLICATIONS,
				AGENCY_ROUTES.AGENCY_EMPLOYEES
			],
			...AGENCY_PERMISSIONS.canViewAgencyPage({user, websiteSettings})
		},
		{
			label: t('candidate_search'),
			icon: IconUser,
			route: getRouteWithLocale({
				route: CANDIDATE_ROUTES.CANDIDATE_SEARCH_LIST
			}),
			isVisible: CANDIDATES_SEARCH_PERMISSIONS.canViewCandidatesSearchPage({
				websiteSettings,
				user
			}).isVisible,
			routesToActivate: [CANDIDATE_ROUTES.CANDIDATE_SEARCH_LIST]
		},
		{
			label: t('career_fair_events'),
			route: getRouteWithLocale({
				route: CAREER_FAIR_EVENTS_ROUTES.LIST
			}),
			icon: IconSchool,
			...CAREER_FAIR_EVENTS_PERMISSIONS.canViewCareerFairEventsPage({
				user,
				websiteSettings
			}),
			routesToActivate: [
				CAREER_FAIR_EVENTS_ROUTES.LIST,
				CAREER_FAIR_EVENTS_ROUTES.CREATE,
				CAREER_FAIR_EVENTS_ROUTES.UPDATE,
				CAREER_FAIR_EVENTS_ROUTES.DETAILS
			]
		},
		{
			label: t('graduated_candidates'),
			route: getRouteWithLocale({
				route: GRADUATES_ROUTES.LIST
			}),
			icon: IconListDetails,
			isVisible: GRADUATE_SEARCH_PERMISSIONS.canViewGraduateSearchPage({
				user,
				websiteSettings
			}).isVisible,
			routesToActivate: [GRADUATES_ROUTES.LIST]
		},
		{
			label: t('multi-employer'),
			route: MULTI_EMPLOYER_ROUTES.MULTI_EMPLOYER_COMPANY,
			icon: IconBuilding,
			...MULTI_EMPLOYER_PERMISSIONS.canViewMultiEmployerCompanyPage({
				user
			}),
			routesToActivate: []
		},
		{
			label: t('settings'),
			icon: IconSettings,
			route: USERS_SETTINGS_ROUTES.ADMIN_SETTINGS({t, user, websiteSettings}),
			routesToActivate: [
				SETTINGS_ROUTES.SECURITY,
				SETTINGS_ROUTES.DICTIONARY_SETTINGS,
				SETTINGS_ROUTES.AUDIT_LOG_SETTINGS,
				SETTINGS_ROUTES.AUDIT_LOG_SECURITY_SETTINGS,
				ADMIN_SETTINGS_ROUTES.REMINDERS,
				PAYMENT_GATEWAY_ROUTES.MOYASAR,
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
				SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_LIST,
				OFFER_SETTINGS_ROUTES.OFFER_REQUISITION,
				OFFER_SETTINGS_ROUTES.OFFER_REQUISITION_TYPE,
				SETTINGS_STAGES_ROUTES.STAGE_TEMPLATES_LIST,
				USERS_SETTINGS_ROUTES.GRANTED_USERS,
				SETTINGS_ROUTES.USER_ROLES_CREATE,
				SETTINGS_ROUTES.USER_ROLES_UPDATE,
				USERS_SETTINGS_ROUTES.USERS_LIST,
				OFFER_SETTINGS_ROUTES.ROUTING_DOCS_UPDATE,
				OFFER_SETTINGS_ROUTES.ROUTING_DOCS_CREATE,
				OFFER_SETTINGS_ROUTES.ROUTING_DOCS_LIST,
				ALERT_TEMPLATES_ROUTES.ALERT_TEMPLATES,
				OFFER_SETTINGS_ROUTES.SALARY_SCALE_STRUCTURE,
				OFFER_SETTINGS_ROUTES.SALARY_SCALE_UNITS,
				HIRING_PROGRAM_ROUTES.LIST,
				HIRING_PROGRAM_ROUTES.CREATE,
				HIRING_PROGRAM_ROUTES.UPDATE,
				OFFER_SETTINGS_ROUTES.SALARY_RANGE,
				OFFER_SETTINGS_ROUTES.OFFER_LETTERS_LIST,
				OFFER_SETTINGS_ROUTES.OFFER_LETTERS_CREATE,
				OFFER_SETTINGS_ROUTES.OFFER_LETTERS_UPDATE,
				SETTINGS_SURVEY_BUILDER_ROUTES.THEME_LIST,
				OFFER_SETTINGS_ROUTES.ROUTING_DOCS_LIST,
				USERS_SETTINGS_ROUTES.USERS_GROUP,
				ADMIN_SETTINGS_ROUTES.ACCESS_REQUESTS,
				INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.LIST_INTERVIEW_EXTRA_FIELDS,
				INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.CREATE_INTERVIEW_EXTRA_FIELDS,
				INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.UPDATE_INTERVIEW_EXTRA_FIELDS,
				INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.LIST,
				INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.CREATE,
				INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.UPDATE,
				THEME_SETTINGS_ROUTES.LOGO_AND_THEME,
				THEME_SETTINGS_ROUTES.WEBSITE_SOCIAL_MEDIA,
				QUESTION_BUILDER_ROUTES.QUESTION_BUILDER_LIST,
				QUESTION_BUILDER_ROUTES.CREATE_QUESTION_BUILDER,
				QUESTION_BUILDER_ROUTES.EDIT_QUESTION_BUILDER,
				SETTINGS_SURVEY_BUILDER_ROUTES.LIST,
				SETTINGS_SURVEY_BUILDER_ROUTES.CREATE,
				SETTINGS_SURVEY_BUILDER_ROUTES.UPDATE,
				SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_LIST,
				SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_CREATE,
				SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_UPDATE,
				SETTINGS_SURVEY_BUILDER_ROUTES.THEME_LIST,
				JOB_EXTRA_FIELDS_ROUTES.LIST_JOB_EXTRA_FIELDS,
				JOB_EXTRA_FIELDS_ROUTES.CREATE_JOB_EXTRA_FIELDS,
				JOB_EXTRA_FIELDS_ROUTES.UPDATE_JOB_EXTRA_FIELDS,
				ASSESSMENT_BUILDER_ROUTES.LIST,
				ASSESSMENT_BUILDER_ROUTES.CREATE,
				ASSESSMENT_BUILDER_ROUTES.UPDATE,
				EVALUATION_FORM_ROUTES.LAYOUT,
				EVALUATION_FORM_ROUTES.EVALUATION_FORM_LAYOUTS_UPDATE,
				EVALUATION_FORM_ROUTES.EVALUATION_FORM_LAYOUTS_CREATE,
				COMPANIES_ROUTES.COMPANIES_LIST,
				EVALUATION_FORM_ROUTES.LIST,
				EVALUATION_FORM_ROUTES.CREATE,
				EVALUATION_FORM_ROUTES.UPDATE,
				EVALUATION_FORM_ROUTES.THEME,
				OFFER_SETTINGS_ROUTES.ROUTING_DOCS_LIST,
				ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE,
				ORG_STRUCTURE_SETTINGS_ROUTES.CREATE_ORG_STRUCTURE,
				ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE_UNITS_UPDATE,
				ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE_UPDATE,
				BENEFITS_AND_DEDUCTIONS_ROUTES.LIST,
				BENEFITS_AND_DEDUCTIONS_ROUTES.CREATE,
				BENEFITS_AND_DEDUCTIONS_ROUTES.UPDATE,
				SETTINGS_STAGES_ROUTES.STAGES_LIST,
				SETTINGS_STAGES_ROUTES.STAGE_TEMPLATE_UPDATE_ROUTE,
				JOB_TEMPLATES_ROUTES.JOB_TEMPLATES,
				JOB_TEMPLATES_ROUTES.JOB_TEMPLATES_CREATE,
				JOB_TEMPLATES_ROUTES.JOB_TEMPLATES_UPDATE
			],
			isVisible: ADMIN_SETTINGS_PERMISSIONS.canViewAdminSettingsPage({
				t,
				websiteSettings,
				user
			}).isVisible
		}
	];
};
