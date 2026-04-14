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
	AGENCY_SHARED_JOBS: (userId: string): string => `/agency/${userId}/shared-jobs`,
	AGENCY_SHARED_DOCUMENTS: '/agency/[agencyId]/shared-documents',
	AGENCY_DETAILS_SHARED_JOBS: '/agency/[agencyId]/shared-jobs',
	AGENCY_DETAILS: '/agency/[agencyId]',
	AGENCY_PENDING_APPLICATIONS: '/agency/[agencyId]/shared-pending-applications',
	AGENCY_APPLICATION_DETAILS: ({applicationId}: {applicationId: string}): string =>
		`/agency/application-details/${applicationId}`,
	AGENCY_ITEM_DETAILS: ({isAdminUser, agencyId}: {isAdminUser: boolean; agencyId: string}): string => {
		return isAdminUser ? `/agency/details/${agencyId}/shared-jobs` : `/agency/${agencyId}/shared-jobs`;
	},
	AGENCY_BASE_ROUTE: ({agencyId, selectedTab}: {agencyId: string; selectedTab: string}): string => {
		switch (selectedTab) {
			case AGENCY_TAB_KEYS.PENDING_SHARED_APPLICATIONS:
				return getRouteWithLocale({
					route: `/agency/${agencyId}/${AGENCY_TAB_KEYS.PENDING_SHARED_APPLICATIONS}`
				});
			default:
				return `/agency/agency-details/${agencyId}${selectedTab}`;
		}
	}
};
export const AGENCY_DYNAMIC_ROUTES = [
	AGENCY_ROUTES.AGENCY_DETAILS_SHARED_JOBS,
	AGENCY_ROUTES.AGENCY_PENDING_APPLICATIONS
];
