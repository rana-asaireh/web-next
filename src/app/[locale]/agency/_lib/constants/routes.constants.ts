export const AGENCY_ROUTES = {
	AGENCY_LIST: '/agency/list',
	AGENCY_APPLICATIONS_DETAILS: 'agency/application-details',
	AGENCY_SHARED_JOBS: (userId: string): string => `/agency/agency-details/${userId}/shared-jobs`,
	AGENCY_DETAILS: '/agency/agency-details/[agencyId]',
	AGENCY_BASE_ROUTE: (agencyId: string): string => `/agency/details/${agencyId}`,
	AGENCY_SHARED_DOCUMENTS: '/agency/agency-details/[agencyId]/shared-documents'
};
export const AGENCY_DYNAMIC_ROUTES = [AGENCY_ROUTES.AGENCY_DETAILS, AGENCY_ROUTES.AGENCY_SHARED_DOCUMENTS];
