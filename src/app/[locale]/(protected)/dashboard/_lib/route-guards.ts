import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessDashboardJobAnalytics} from '@dashboard/job-analytics/_guards/guards';
import {isAllowedToAccessTopKeywordsSearchPage} from '@dashboard/job-analytics/top-keywords-searched/_guards/guard';
import {isAllowedToAccessRecruiterConversionsPage} from '@dashboard/job-analytics/recruiter-conversions/_guards/guard';
import {isAllowedToAccessDashboardCandidateAnalytics} from '@users/admin/dashboard/candidate-analytics/_guards/guard';
import {isAllowedToAccessDashboardJobRequisitions} from '@users/admin/dashboard/job-requisitions/_guards/guard';
import {ADMIN_DASHBOARD_ROUTES} from './constants/routes.constants';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isAllowedToAccessVacancyDetailsPage} from '@dashboard/job-analytics/vacancy-details/_guards/guard';

export const DASHBOARD_GUARDS: IGuards = {
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_ANALYTICS]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
		isAllowedToAccessDashboardJobAnalytics({user, websiteSettings}),
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_CANDIDATE_ANALYTICS]: (user: IUserFullData) =>
		isAllowedToAccessDashboardCandidateAnalytics({
			user
		}),
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_REQUISITIONS]: (user: IUserFullData) =>
		isAllowedToAccessDashboardJobRequisitions({
			user
		}),
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_VACANCIES_ANALYTICS_DETAILS]: (user: IUserFullData) =>
		isAllowedToAccessVacancyDetailsPage({user}),
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_TOP_KEYWORDS_SEARCH]: (user: IUserFullData) =>
		isAllowedToAccessTopKeywordsSearchPage({user}),
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_RECRUITER_CONVERSIONS]: (user: IUserFullData) =>
		isAllowedToAccessRecruiterConversionsPage({user})
};
