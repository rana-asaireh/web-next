import {isSiteEmployer, isSiteManager, isSuperAdmin} from '@users/_lib/utils/user-type';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {SCREEN_KEYS} from '@system-admin/_lib/constants/screen-visibility';
import {isScreenVisible} from '@system-admin/_lib/utils/screen-visibility';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

const ADMIN_DASHBOARD_JOB_ANALYTICS_PERMISSIONS_PAGE: string[] = [
	USER_PERMISSIONS.DASHBOARD_FILTER_CONTROL,
	USER_PERMISSIONS.DASHBOARD_VIEW_PUBLISHED_JOBS_BREAKDOWN_AND_ACTIVE_JOBS_AGEING,
	USER_PERMISSIONS.DASHBOARD_VIEW_ACTIVE_VACANCIES_BREAKDOWN_AND_VACANCY_ANALYSIS,
	USER_PERMISSIONS.DASHBOARD_VIEW_EXPIRED_JOBS_STATUS_AND_CANDIDATE_SEARCHES,
	USER_PERMISSIONS.DASHBOARD_VIEW_APPLICATION_STATS,
	USER_PERMISSIONS.DASHBOARD_VIEW_JOBS_BY_COUNTRIES_AND_CITIES,
	USER_PERMISSIONS.DASHBOARD_VIEW_ACTIVITIES,
	USER_PERMISSIONS.DASHBOARD_VIEW_APPLICANTS_ANALYSIS,
	USER_PERMISSIONS.DASHBOARD_VIEW_JOBS_DETAILS,
	USER_PERMISSIONS.DASHBOARD_VIEW_OFFERS_DETALIS,
	USER_PERMISSIONS.DASHBOARD_VIEW_CURRENT_HIRING_STATUS,
	USER_PERMISSIONS.DASHBOARD_VIEW_RECRUITMENT_FUNNEL,
	USER_PERMISSIONS.DASHBOARD_VIEW_LENGTH_OF_RECRUITMENT_PROCESS,
	USER_PERMISSIONS.DASHBOARD_VIEW_RECRUITMENT_METRICS,
	USER_PERMISSIONS.DASHBOARD_VIEW_RECRUITMENT_CONVERSIONS,
	USER_PERMISSIONS.DASHBOARD_VIEW_EXPIRED_JOBS,
	USER_PERMISSIONS.DASHBOARD_VIEW_SOON_TO_EXPIRE_JOBS,
	USER_PERMISSIONS.DASHBOARD_VIEW_RECENTLY_ADDED_JOBS,
	USER_PERMISSIONS.DASHBOARD_VIEW_LAST_STAGE_STATUS,
	USER_PERMISSIONS.DASHBOARD_VIEW_JOB_SOURCING_CHANNELS,
	USER_PERMISSIONS.DASHBOARD_VIEW_EXPORT_TO_EXCEL
];
const ADMIN_DASHBOARD_CANDIDATE_ANALYTICS_PERMISSIONS_PAGE: string[] = [
	USER_PERMISSIONS.DASHBOARD_VIEW,
	USER_PERMISSIONS.DASHBORD_ITEM_VIEW_CANDIDATE_ANALYTICS
];
const ADMIN_DASHBOARD_VACANCY_DETAILS_PERMISSIONS_PAGE: string[] = [USER_PERMISSIONS.DASHBOARD_VIEW_JOBS_DETAILS];
const ADMIN_DASHBOARD_RECRUITER_CONVERSIONS_PERMISSIONS_PAGE: string[] = [
	USER_PERMISSIONS.DASHBOARD_VIEW_RECRUITMENT_CONVERSIONS
];
const ADMIN_DASHBOARD_TOP_KEYWORDS_SEARCHED_PERMISSIONS_PAGE: string[] = [
	USER_PERMISSIONS.DASHBOARD_VIEW_EXPIRED_JOBS_STATUS_AND_CANDIDATE_SEARCHES
];
const ADMIN_DASHBOARD_JOB_REQUISITIONS_PERMISSIONS_PAGE: string[] = [
	USER_PERMISSIONS.DASHBOARD_VIEW_BUDGETED_VACANCIES,
	USER_PERMISSIONS.DASHBOARD_VIEW_AVERAGE_TIME_TO_APPROVE_REQUISITION,
	USER_PERMISSIONS.DASHBOARD_VIEW_REQUESTED_VACANCIES,
	USER_PERMISSIONS.DASHBOARD_VIEW_JOBS_AND_REQUISITION_TIME_CALCULATION,
	USER_PERMISSIONS.DASHBOARD_VIEW_JOB_REQUISITION_BREAKDOWN
];

export const DASHBOARD_PERMISSIONS = {
	canViewDashboardPage: (user: IUserFullData, websiteSettings?: IWebsiteSettings): IKbProtectedItem => {
		const {screen_visibility} = websiteSettings || {};
		const isDashboardScreenVisible = isScreenVisible({
			screenVisibility: screen_visibility,
			key: SCREEN_KEYS.DASHBOARD
		});

		const requiredPermissions = [
			...ADMIN_DASHBOARD_JOB_ANALYTICS_PERMISSIONS_PAGE,
			...ADMIN_DASHBOARD_CANDIDATE_ANALYTICS_PERMISSIONS_PAGE,
			...ADMIN_DASHBOARD_JOB_REQUISITIONS_PERMISSIONS_PAGE,
			USER_PERMISSIONS.DASHBOARD_SHOW_MY_JOBS,
			USER_PERMISSIONS.SITE_MANAGER_ADMIN,
			USER_PERMISSIONS.EMPLOYER_ADMIN,
			USER_PERMISSIONS.SUPER_ADMIN
		];

		return {
			requiredPermissions,
			isVisible:
				(isDashboardScreenVisible &&
					hasPermissions({userPermissions: user.permissions || [], requiredPermissions})) ||
				isSiteManager({user}) ||
				isSiteEmployer({user}),
			requiredRoles: []
		};
	},
	canViewAdminDashboardJobAnalyticsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => ({
		isVisible:
			isScreenVisible({
				screenVisibility: websiteSettings?.screen_visibility,
				key: SCREEN_KEYS.DASHBOARD
			}) &&
			(isSuperAdmin({userPermissions: user.permissions}) ||
				isSiteManager({
					user
				}) ||
				isSiteEmployer({
					user
				}) ||
				hasPermissions({
					userPermissions: user.permissions ?? [],
					requiredPermissions: [USER_PERMISSIONS.DASHBOARD_VIEW]
				}) ||
				hasPermissions({
					userPermissions: user.permissions ?? [],
					requiredPermissions: [
						USER_PERMISSIONS.DASHBOARD_SHOW_MY_JOBS,
						...ADMIN_DASHBOARD_JOB_ANALYTICS_PERMISSIONS_PAGE
					]
				}))
	}),
	canViewAdminDashboardCandidateAnalyticsPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		requiredPermissions: ADMIN_DASHBOARD_CANDIDATE_ANALYTICS_PERMISSIONS_PAGE,
		isVisible:
			isSuperAdmin({userPermissions: user.permissions}) ||
			isSiteManager({
				user
			}) ||
			isSiteEmployer({
				user
			})
	}),
	canViewAdminDashboardJobRequisitionsPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.DASHBOARD_VIEW, ...ADMIN_DASHBOARD_JOB_REQUISITIONS_PERMISSIONS_PAGE],
		isVisible:
			isSuperAdmin({userPermissions: user?.permissions}) ||
			isSiteManager({
				user
			}) ||
			isSiteEmployer({
				user
			})
	}),
	canViewDashboardVacancyDetailsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => ({
		isVisible:
			isScreenVisible({
				screenVisibility: websiteSettings?.screen_visibility,
				key: SCREEN_KEYS.DASHBOARD
			}) &&
			(isSuperAdmin({userPermissions: user.permissions}) ||
				isSiteManager({user}) ||
				isSiteEmployer({user}) ||
				hasPermissions({
					userPermissions: user.permissions ?? [],
					requiredPermissions: [USER_PERMISSIONS.DASHBOARD_VIEW]
				}) ||
				hasPermissions({
					userPermissions: user.permissions ?? [],
					requiredPermissions: [
						USER_PERMISSIONS.DASHBOARD_SHOW_MY_JOBS,
						...ADMIN_DASHBOARD_VACANCY_DETAILS_PERMISSIONS_PAGE
					]
				}))
	}),
	canViewDashboardRecruiterConversionsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => ({
		isVisible:
			isScreenVisible({
				screenVisibility: websiteSettings?.screen_visibility,
				key: SCREEN_KEYS.DASHBOARD
			}) &&
			(isSuperAdmin({userPermissions: user.permissions}) ||
				isSiteManager({user}) ||
				isSiteEmployer({user}) ||
				hasPermissions({
					userPermissions: user.permissions ?? [],
					requiredPermissions: [USER_PERMISSIONS.DASHBOARD_VIEW]
				}) ||
				hasPermissions({
					userPermissions: user.permissions ?? [],
					requiredPermissions: [
						USER_PERMISSIONS.DASHBOARD_SHOW_MY_JOBS,
						...ADMIN_DASHBOARD_RECRUITER_CONVERSIONS_PERMISSIONS_PAGE
					]
				}))
	}),
	canViewDashboardTopKeywordsSearchedPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => ({
		isVisible:
			isScreenVisible({
				screenVisibility: websiteSettings?.screen_visibility,
				key: SCREEN_KEYS.DASHBOARD
			}) &&
			(isSuperAdmin({userPermissions: user.permissions}) ||
				isSiteManager({user}) ||
				isSiteEmployer({user}) ||
				hasPermissions({
					userPermissions: user.permissions ?? [],
					requiredPermissions: [USER_PERMISSIONS.DASHBOARD_VIEW]
				}) ||
				hasPermissions({
					userPermissions: user.permissions ?? [],
					requiredPermissions: [
						USER_PERMISSIONS.DASHBOARD_SHOW_MY_JOBS,
						...ADMIN_DASHBOARD_TOP_KEYWORDS_SEARCHED_PERMISSIONS_PAGE
					]
				}))
	}),
	canExportDashboardReport: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.DASHBOARD_VIEW_EXPORT_TO_EXCEL]
	}),
	canFilterDashboard: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.DASHBOARD_FILTER_CONTROL]
	})
};
