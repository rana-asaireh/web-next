import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessDashboardCandidateAnalytics} from '@users/admin/dashboard/candidate-analytics/_guards/guard';
import {isAllowedToAccessDashboardJobRequisitions} from '@users/admin/dashboard/job-requisitions/_guards/guard';
import {ADMIN_DASHBOARD_ROUTES} from './constants/routes.constants';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isAllowedToAccessDashboardJobAnalytics} from '@dashboard/job-analytics/_guards/guards';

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
		})
};
