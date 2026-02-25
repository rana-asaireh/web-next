export const AGENCY_ROUTES = {
	AGENCY_LIST: '/agency/list',
	AGENCY_APPLICATIONS_DETAILS: 'agency/application-details',
	AGENCY_SHARED_JOBS: (userId: string): string => `/agency/agency-details/${userId}/shared-jobs`,
	AGENCY_DETAILS: ({agencyId}: {agencyId: string}): string => `/admin/agency/details/${agencyId}`
};
