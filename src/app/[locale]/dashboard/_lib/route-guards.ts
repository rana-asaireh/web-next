import {
	ADMIN_DASHBOARD_ROUTES,
	DASHBOARD_ROUTES
} from '@dashboard/_lib/constants/constants';
import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessDashboard} from '@dashboard/_guards/guards';
import {isAllowedToAccessTopKeywordsSearch} from '@dashboard/top-keywords-search/guards/guard';
import {isAllowedToAccessDashboardVacanciesDetails} from '@dashboard/dashboard-vacancy-analytics-details/guards/guards';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedAccessToAdminDashboard} from '@users/admin/dashboard/_guards/guards';
import {isAllowedToAccessTopAdminKeywordsSearch} from '@users/admin/dashboard/top-keywords-search/guards/guard';
import {isAllowedToAccessDashboardAdminVacanciesDetails} from '@users/admin/dashboard/dashboard-vacancy-analytics-details/guards/guards';

export const DASHBOARD_GUARDS: IGuards = {
	[DASHBOARD_ROUTES.DASHBOARD()]: (user: IUserLightDataWithPermissions) =>
		isAllowedToAccessDashboard({user}),
	[DASHBOARD_ROUTES.TOP_KEYWORDS_SEARCH()]: (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessTopKeywordsSearch({user}),
	[DASHBOARD_ROUTES.VACANCIES_ANALYTICS_DETAILS()]: (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessDashboardVacanciesDetails({user}),
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD]: (
		user: IUserLightDataWithPermissions
	) => isAllowedAccessToAdminDashboard({user}),
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_TOP_KEYWORDS_SEARCH]: (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessTopAdminKeywordsSearch({user}),
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_VACANCIES_ANALYTICS_DETAILS]: (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessDashboardAdminVacanciesDetails({user})
};
