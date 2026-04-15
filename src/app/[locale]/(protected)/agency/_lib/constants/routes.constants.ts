import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

export const AGENCY_TAB_KEYS = {
	//TODO: update the route to the real route in each story
	SHARED_JOBS: '/shared-jobs',
	PENDING_SHARED_APPLICATIONS: '/shared-pending-applications',
	COMPLETED_SHARED_APPLICATIONS: '/completed-shared-applications',
	EMPLOYEES: '/employees',
	SHARED_DOCUMENTS: '/shared-documents'
} as const;

export const AGENCY_ROUTES = {
	AGENCY_LIST: '/agency/list',
	AGENCY_APPLICATIONS_DETAILS: 'agency/application-details',
	AGENCY_SHARED_DOCUMENTS: '/agency/[agencyId]/shared-documents',
	AGENCY_DETAILS_SHARED_JOBS: '/agency/[agencyId]/shared-jobs',
	AGENCY_ITEM_DETAILS: ({isAdminUser, agencyId}: {isAdminUser: boolean; agencyId: string}): string => {
		return isAdminUser ? `/agency/details/${agencyId}/shared-jobs` : `/agency/${agencyId}/shared-jobs`;
	},
	AGENCY_BASE_ROUTE: ({agencyId, selectedTab}: {agencyId: string; selectedTab: string}): string => {
		switch (selectedTab) {
			case AGENCY_TAB_KEYS.SHARED_JOBS:
				return getRouteWithLocale({route: `/agency/${agencyId}/${AGENCY_TAB_KEYS.SHARED_JOBS}`});
			case AGENCY_TAB_KEYS.SHARED_DOCUMENTS:
				return getRouteWithLocale({
					route: `/agency/${agencyId}/${AGENCY_TAB_KEYS.SHARED_DOCUMENTS}`
				});
			case AGENCY_TAB_KEYS.PENDING_SHARED_APPLICATIONS:
				return getRouteWithLocale({
					route: `/agency/${agencyId}/${AGENCY_TAB_KEYS.PENDING_SHARED_APPLICATIONS}`
				});
			case AGENCY_TAB_KEYS.EMPLOYEES:
				return getRouteWithLocale({route: `/agency/${agencyId}/${AGENCY_TAB_KEYS.EMPLOYEES}`});

			default:
				return `/agency/agency-details/${agencyId}${selectedTab}`;
		}
	},
	TALENT_ACQUISITION_AGENCY_APPLICATION: ({jobId, id}: {jobId: string; id: string}): string =>
		`/admin/talent-acquisition/application/${jobId}?agency=${id}`,
	UPLOADED_JOB_APPLICATION_AGENCY_CANDIDATES: `/agency/agency-candidates`,
	UPLOADED_JOB_APPLICATION: `/agency/applications`,
	AGENCY_JOB_DETAILS: ({jobId}: {jobId: string}): string => `/agency/job-details/${jobId}`,
	AGENCY_APPLICATION_DETAILS: ({applicationId}: {applicationId: string}): string =>
		`/agency/application-details/${applicationId}`,
	AGENCY_JOB_POST_DETAILS: ({
		isAdminUser,
		jobId,
		agencyId,
		isAgencyCandidateProtectedWorkFlow,
		uploadedJobApplicationQueryParams
	}: {
		isAdminUser: boolean;
		jobId: string;
		agencyId: string;
		isAgencyCandidateProtectedWorkFlow: boolean;
		uploadedJobApplicationQueryParams: URLSearchParams;
	}): string =>
		isAdminUser
			? AGENCY_ROUTES.TALENT_ACQUISITION_AGENCY_APPLICATION({jobId, id: agencyId})
			: isAgencyCandidateProtectedWorkFlow
				? getRouteWithLocale({
						route: `${AGENCY_ROUTES.UPLOADED_JOB_APPLICATION_AGENCY_CANDIDATES}?${uploadedJobApplicationQueryParams}`
					})
				: getRouteWithLocale({
						route: `${AGENCY_ROUTES.UPLOADED_JOB_APPLICATION}?${uploadedJobApplicationQueryParams}`
					}),
	AGENCY_PENDING_APPLICATIONS: '/agency/[agencyId]/shared-pending-applications',
	AGENCY_EMPLOYEES: `/agency/[agencyId]/employees`
};
export const AGENCY_DYNAMIC_ROUTES = [
	AGENCY_ROUTES.AGENCY_DETAILS_SHARED_JOBS,
	AGENCY_ROUTES.AGENCY_SHARED_DOCUMENTS,
	AGENCY_ROUTES.AGENCY_PENDING_APPLICATIONS,
	AGENCY_ROUTES.AGENCY_EMPLOYEES
];
