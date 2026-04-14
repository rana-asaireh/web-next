import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

export const AGENCY_TAB_KEYS = {
	//TODO: update the route to the real route in each story
	SHARED_JOBS: 'shared-jobs',
	PENDING_SHARED_APPLICATIONS: 'pending-shared-applications',
	COMPLETED_SHARED_APPLICATIONS: 'completed-shared-applications',
	EMPLOYEES: 'employees',
	SHARED_DOCUMENTS: 'shared-documents'
} as const;

export const AGENCY_ROUTES = {
	AGENCY_LIST: '/agency/list',
	AGENCY_DETAILS_SHARED_JOBS: '/agency/[agencyId]/shared-jobs',
	AGENCY_APPLICATIONS_DETAILS: 'agency/application-details',
	AGENCY_SHARED_DOCUMENTS: '/agency/[agencyId]/shared-documents',
	AGENCY_ITEM_DETAILS: ({isAdminUser, agencyId}: {isAdminUser: boolean; agencyId: string}): string => {
		return isAdminUser ? `/agency/details/${agencyId}/shared-jobs` : `/agency/${agencyId}/shared-jobs`;
	},
	AGENCY_BASE_ROUTE: ({agencyId, selectedTab}: {agencyId: string; selectedTab: string}): string => {
		switch (selectedTab) {
			case AGENCY_TAB_KEYS.SHARED_DOCUMENTS:
				return getRouteWithLocale({
					route: `/agency/${agencyId}/${AGENCY_TAB_KEYS.SHARED_DOCUMENTS}`
				});
			case AGENCY_TAB_KEYS.SHARED_JOBS:
				return getRouteWithLocale({route: `/agency/${agencyId}/${AGENCY_TAB_KEYS.SHARED_JOBS}`});
			default:
				return `/agency/agency-details/${agencyId}${selectedTab}`;
		}
	},
	UPLOADED_JOB_APPLICATION: ({jobTitle, jobId, id}: {jobTitle: string; jobId: string; id: string}): string =>
		`/agency/uploaded-job-applications/applications;jobTitle=${jobTitle};jobId=${jobId};id=${id}`,
	TALENT_ACQUISITION_AGENCY_APPLICATION: ({jobId, id}: {jobId: string; id: string}): string =>
		`/admin/talent-acquisition/application/${jobId}?agency=${id}`,
	UPLOADED_JOB_APPLICATION_AGENCY_CANDIDATES: ({
		jobTitle,
		jobId,
		id
	}: {
		jobTitle: string;
		jobId: string;
		id: string;
	}): string => `/agency/uploaded-job-applications/agency-candidates;jobTitle=${jobTitle};jobId=${jobId};id=${id}`,
	AGENCY_JOB_POST_DETAILS: ({
		isAdminUser,
		jobId,
		agencyId,
		jobTitle,
		isAgencyCandidateProtectedWorkFlow
	}: {
		isAdminUser: boolean;
		jobId: string;
		agencyId: string;
		jobTitle: string;
		isAgencyCandidateProtectedWorkFlow: boolean;
	}): string =>
		isAdminUser
			? AGENCY_ROUTES.TALENT_ACQUISITION_AGENCY_APPLICATION({jobId, id: agencyId})
			: isAgencyCandidateProtectedWorkFlow
				? AGENCY_ROUTES.UPLOADED_JOB_APPLICATION_AGENCY_CANDIDATES({
						jobId,
						jobTitle,
						id: agencyId
					})
				: AGENCY_ROUTES.UPLOADED_JOB_APPLICATION({jobId, jobTitle, id: agencyId})
};
export const AGENCY_DYNAMIC_ROUTES = [AGENCY_ROUTES.AGENCY_SHARED_DOCUMENTS];
