export const AGENCY_ROUTES = {
	AGENCY_LIST: '/admin/agency/list',
	AGENCY_APPLICATIONS_DETAILS: 'agency/application-details',
	AGENCY_SHARED_JOBS: (userId: string): string =>
		`/agency/agency-details/${userId}/shared-jobs`
};
