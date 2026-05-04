import {USER_TYPE} from '@users/_lib/models/user.enum';
import {UserType} from '@users/_lib/models/user.type';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessDashboardCandidateAnalytics} from '@users/admin/dashboard/candidate-analytics/_guards/guard';
import {isAllowedToAccessDashboardJobAnalytics} from '@dashboard/job-analytics/_guards/guards';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const ADMIN_DASHBOARD_ROUTES = {
	ADMIN_DASHBOARD: '/admin/dashboard',
	ADMIN_DASHBOARD_JOB_ANALYTICS: '/dashboard/job-analytics',
	ADMIN_DASHBOARD_CANDIDATE_ANALYTICS: '/admin/dashboard/candidate-analytics',
	ADMIN_DASHBOARD_JOB_REQUISITIONS: '/admin/dashboard/job-requisitions',
	ADMIN_DASHBOARD_TOP_KEYWORDS_SEARCH: '/admin/dashboard/job-analytics/top-key-words-searched',
	ADMIN_DASHBOARD_VACANCIES_ANALYTICS_DETAILS: '/admin/dashboard/job-analytics/vacancy-details',
	ADMIN_DASHBOARD_RECRUITER_CONVERSIONS: '/admin/dashboard/job-analytics/recruiter-conversions'
};

export const DASHBOARD_ROUTES = {
	DASHBOARD: (user?: IUserFullData, websiteSettings?: IWebsiteSettings): string => {
		if (isAllowedToAccessDashboardJobAnalytics({user, websiteSettings})) {
			return ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_ANALYTICS;
		} else if (isAllowedToAccessDashboardCandidateAnalytics({user})) {
			return ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_CANDIDATE_ANALYTICS;
		}

		return ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_REQUISITIONS;
	},
	TOP_KEYWORDS_SEARCH: (userType?: UserType | undefined): string => {
		switch (userType) {
			case USER_TYPE.ADMIN:
			default:
				return ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_TOP_KEYWORDS_SEARCH;
		}
	},
	VACANCIES_ANALYTICS_DETAILS: (userType?: UserType | undefined): string => {
		switch (userType) {
			case USER_TYPE.ADMIN:
			default:
				return ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_VACANCIES_ANALYTICS_DETAILS;
		}
	},
	RECRUITER_CONVERSIONS: (userType?: UserType | undefined): string => {
		switch (userType) {
			case USER_TYPE.ADMIN:
			default:
				return ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_RECRUITER_CONVERSIONS;
		}
	}
};

export const TALENT_ACQUISITION_ROUTES = {
	CANDIDATE_PROFILE: (id: string): string => `/admin/talent-acquisition/candidate-search/profile/${id}`,
	APPLICATION_DETAILS: (id: string): string => `/admin/talent-acquisition/application-details/${id}`,
	APPLICATION: (id: string): string => `/admin/talent-acquisition/application/${id}`
};

export const JOB_PUBLIC_ROUTES = {
	JOB_DETAILS: (id: string): string => `/jobs/details/${id}`
};
