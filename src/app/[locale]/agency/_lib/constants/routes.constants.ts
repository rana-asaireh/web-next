export const AGENCY_ROUTES = {
	AGENCY_LIST: '/agency/list',
	AGENCY_APPLICATIONS_DETAILS: 'agency/application-details',
	AGENCY_SHARED_JOBS: (userId: string): string => `/agency/agency-details/${userId}/shared-jobs`,
	AGENCY_DETAILS_SHARED_JOBS: '/agency/agency-details/[agencyId]/shared-jobs',
	AGENCY_BASE_ROUTE: (agencyId: string): string => `/agency/agency-details/${agencyId}`,
	UPLOADED_JOB_APPLICATION_AGENCY_CANDIDATES: ({
		jobTitle,
		jobId,
		id
	}: {
		jobTitle: string;
		jobId: string;
		id: string;
	}): string => `/agency/uploaded-job-applications/agency-candidates;jobTitle=${jobTitle};jobId=${jobId};id=${id}`,
	UPLOADED_JOB_APPLICATION: `/agency/uploaded-job-applications/applications`,
	TALENT_ACQUISITION_AGENCY_APPLICATION: ({jobId, id}: {jobId: string; id: string}): string =>
		`/admin/talent-acquisition/application/${jobId}?agency=${id}`,
	AGENCY_JOB_DETAILS: ({jobId}: {jobId: string}): string => `/agency/job-details/${jobId}`,
	AGENCY_APPLICATION_DETAILS: ({applicationId}: {applicationId: string}): string =>
		`/agency/application-details/${applicationId}`
};
export const AGENCY_DYNAMIC_ROUTES = [AGENCY_ROUTES.AGENCY_DETAILS_SHARED_JOBS];
