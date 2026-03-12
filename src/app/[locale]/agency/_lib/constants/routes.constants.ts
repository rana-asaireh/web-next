export const AGENCY_ROUTES = {
	AGENCY_LIST: '/agency/list',
	AGENCY_APPLICATIONS_DETAILS: 'agency/application-details',
	AGENCY_SHARED_JOBS: (userId: string): string => `/agency/agency-details/${userId}/shared-jobs`,
	AGENCY_DETAILS_SHARED_JOBS: '/agency/agency-details/[agencyId]/shared-jobs',
	AGENCY_BASE_ROUTE: (agencyId: string): string => `/agency/agency-details/${agencyId}`
};
export const AGENCY_DYNAMIC_ROUTES = [AGENCY_ROUTES.AGENCY_DETAILS_SHARED_JOBS];
