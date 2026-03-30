export const AGENCY_ROUTES = {
	AGENCY_LIST: '/agency/list',
	AGENCY_APPLICATIONS_DETAILS: 'agency/application-details',
	AGENCY_SHARED_JOBS: (userId: string): string => `/agency/agency-details/${userId}/shared-jobs`,
	AGENCY_DETAILS: '/agency/agency-details/[agencyId]',
	AGENCY_BASE_ROUTE: (agencyId: string): string => `/agency/details/${agencyId}`,
	AGENCY_PENDING_APPLICATIONS: '/agency/agency-details/[agencyId]/shared-applications/applications/pending',
	AGENCY_COMPLETED_APPLICATIONS: '/agency/agency-details/[agencyId]/shared-applications/applications/completed',
	AGENCY_APPLICATION_DETAILS: ({applicationId}: {applicationId: string}): string =>
		`/agency/application-details/${applicationId}`
};

export const AGENCY_DYNAMIC_ROUTES = [
	AGENCY_ROUTES.AGENCY_DETAILS,
	AGENCY_ROUTES.AGENCY_PENDING_APPLICATIONS,
	AGENCY_ROUTES.AGENCY_COMPLETED_APPLICATIONS
];
