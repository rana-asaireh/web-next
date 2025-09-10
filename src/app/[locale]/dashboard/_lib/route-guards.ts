import {ADMIN_DASHBOARD_ROUTES} from '@dashboard/_lib/constants/constants';
import {
	IUserLightDataWithPermissions,
	IUserLoginData
} from '@users/_lib/models/user-data.interface';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessDashboardJobAnalytics} from '@users/admin/dashboard/job-analytics/_guards/guards';
import {isAllowedToAccessDashboardCandidateAnalytics} from '@users/admin/dashboard/candidate-analytics/_guards/guard';
import {isAllowedToAccessDashboardJobRequisitions} from '@users/admin/dashboard/job-requisitions/_guards/guard';

export const DASHBOARD_GUARDS: IGuards = {
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_ANALYTICS]: (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessDashboardJobAnalytics({user: user as IUserLoginData}),
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_CANDIDATE_ANALYTICS]: (
		user: IUserLightDataWithPermissions
	) =>
		isAllowedToAccessDashboardCandidateAnalytics({
			user: user as IUserLoginData
		}),
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_REQUISITIONS]: (
		user: IUserLightDataWithPermissions
	) =>
		isAllowedToAccessDashboardJobRequisitions({
			user: user as IUserLoginData
		})
};
