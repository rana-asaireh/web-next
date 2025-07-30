import {
	ADMIN_DASHBOARD_ROUTES,
	DASHBOARD_ROUTES
} from '@dashboard/_lib/constants/constants';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isAllowedToAccessDashboard} from '@dashboard/_guards/guards';
import {isAllowedToAccessTopKeywordsSearch} from '@dashboard/top-keywords-search/guards/guard';
import {isAllowedToAccessEditEmployee} from '@settings/employees/edit-employee/[employeeId]/_guards/guard';
import {isAllowedToAccessDashboardVacanciesDetails} from '@dashboard/dashboard-vacancy-analytics-details/guards/guards';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedAccessToAdminDashboard} from '@users/admin/dashboard/_guards/guards';
import {isAllowedToAccessTopAdminKeywordsSearch} from '@users/admin/dashboard/top-keywords-search/guards/guard';
import {isAllowedToAccessDashboardAdminVacanciesDetails} from '@users/admin/dashboard/dashboard-vacancy-analytics-details/guards/guards';

export const DASHBOARD_GUARDS: IGuards = {
	[DASHBOARD_ROUTES.DASHBOARD()]: (user: IUserLoginData) =>
		isAllowedToAccessDashboard({user}),
	[DASHBOARD_ROUTES.TOP_KEYWORDS_SEARCH()]: (user: IUserLoginData) =>
		isAllowedToAccessTopKeywordsSearch({user}),
	'/settings/employees/edit-employee/[employeeId]': (user: IUserLoginData) =>
		isAllowedToAccessEditEmployee({user}),
	[DASHBOARD_ROUTES.VACANCIES_ANALYTICS_DETAILS()]: (user: IUserLoginData) =>
		isAllowedToAccessDashboardVacanciesDetails({user}),
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD]: (user: IUserLoginData) =>
		isAllowedAccessToAdminDashboard({user}),
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_TOP_KEYWORDS_SEARCH]: (
		user: IUserLoginData
	) => isAllowedToAccessTopAdminKeywordsSearch({user}),
	[ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_VACANCIES_ANALYTICS_DETAILS]: (
		user: IUserLoginData
	) => isAllowedToAccessDashboardAdminVacanciesDetails({user})
};
