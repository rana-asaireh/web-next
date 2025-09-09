import {USER_TYPE} from '@users/_lib/models/user.enum';
import {UserType} from '@users/_lib/models/user.type';
import {isAllowedToAccessDashboardCandidateAnalytics} from '@dashboard/candidate-analytics/_guards/guards';
import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessDashboardJobAnalytics} from '../../job-analytics/_guards/guards';

export const ADMIN_DASHBOARD_ROUTES = {
	ADMIN_DASHBOARD: '/admin/dashboard',
	ADMIN_DASHBOARD_JOB_ANALYTICS: '/admin/dashboard/job-analytics',
	ADMIN_DASHBOARD_CANDIDATE_ANALYTICS: '/admin/dashboard/candidate-analytics',
	ADMIN_DASHBOARD_TOP_KEYWORDS_SEARCH: '/admin/dashboard/top-keywords-search',
	ADMIN_DASHBOARD_VACANCIES_ANALYTICS_DETAILS:
		'/admin/dashboard/dashboard-vacancy-analytics-details'
};
export const DASHBOARD_ROUTES = {
	DASHBOARD: (user?: IUserLightDataWithPermissions): string => {
		if (isAllowedToAccessDashboardJobAnalytics({user})) {
			return ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_ANALYTICS;
		} else if (isAllowedToAccessDashboardCandidateAnalytics({user})) {
			return ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_CANDIDATE_ANALYTICS;
		}

		return '/admin/dashboard/job-requisitions';
	},
	TOP_KEYWORDS_SEARCH: (userType?: UserType | undefined): string => {
		switch (userType) {
			case USER_TYPE.ADMIN:
				return ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_TOP_KEYWORDS_SEARCH;
			default:
				return '/dashboard/top-keywords-search';
		}
	},
	VACANCIES_ANALYTICS_DETAILS: (userType?: UserType | undefined): string => {
		switch (userType) {
			case USER_TYPE.ADMIN:
				return ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_VACANCIES_ANALYTICS_DETAILS;
			default:
				return '/dashboard/dashboard-vacancy-analytics-details';
		}
	}
};
export const ACTIVE_JOBS_AGEING = {
	ZERO_TO_TEN: '0-10',
	ELEVEN_TO_TWENTY: '11-20',
	TWENTY_ONE_TO_THIRTY: '21-30',
	THIRTY_PLUS: '30+'
};
export const SEGMENTED_DATE_OPTIONS = {
	ALL: 'all',
	CUSTOM: 'custom',
	YEARLY: 'yearly'
};
