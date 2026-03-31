export const AGENCY_ROUTES = {
	AGENCY_LIST: '/agency/list',
	AGENCY_APPLICATIONS_DETAILS: 'agency/application-details',
	AGENCY_SHARED_JOBS: (userId: string): string => `/agency/agency-details/${userId}/shared-jobs`,
	AGENCY_ADMIN_DETAILS: '/agency/agency-details/[agencyId]',
	AGENCY_DETAILS: '/agency/details/[agencyId]',
	AGENCY_BASE_ROUTE: (agencyId: string): string => `/admin/agency/agency-details/${agencyId}`,
	AGENCY_BASE_ADMIN_ROUTE: (agencyId: string): string => `/admin/agency/details/${agencyId}`,
	AGENCY_EMPLOYEES: `/agency/agency-details/[agencyId]/employees`,
	AGENCY_ADMIN_EMPLOYEES: `/agency/details/[agencyId]/employees`
};
export const AGENCY_DYNAMIC_ROUTES = [
	AGENCY_ROUTES.AGENCY_DETAILS,
	AGENCY_ROUTES.AGENCY_ADMIN_DETAILS,
	AGENCY_ROUTES.AGENCY_EMPLOYEES,
	AGENCY_ROUTES.AGENCY_ADMIN_EMPLOYEES
];
