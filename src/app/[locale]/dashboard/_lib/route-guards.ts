import {ADMIN_DASHBOARD_ROUTES} from '@dashboard/_lib/constants/constants';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessDashboardJobAnalytics} from '@users/admin/dashboard/job-analytics/_guards/guards';
import {isAllowedToAccessDashboardCandidateAnalytics} from '@users/admin/dashboard/candidate-analytics/_guards/guard';
import {isAllowedToAccessDashboardJobRequisitions} from '@users/admin/dashboard/job-requisitions/_guards/guard';

export const DASHBOARD_GUARDS: IGuards = {
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_ANALYTICS]: (
		user: IUserFullData
	) => isAllowedToAccessDashboardJobAnalytics({user}),
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_CANDIDATE_ANALYTICS]: (
		user: IUserFullData
	) =>
		isAllowedToAccessDashboardCandidateAnalytics({
			user
		}),
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_REQUISITIONS]: (
		user: IUserFullData
	) =>
		isAllowedToAccessDashboardJobRequisitions({
			user
		})
};
