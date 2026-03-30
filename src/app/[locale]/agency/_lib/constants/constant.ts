/**
 * Shared applicants status constants
 * Matches Angular: SHARED_APPLICANTS_STATUS from '@shared/constants/stages'
 */
export const SHARED_APPLICANTS_STATUS = {
	PENDING: 'pending',
	COMPLETED: 'completed'
};
export type SharedApplicantsStatusType = (typeof SHARED_APPLICANTS_STATUS)[keyof typeof SHARED_APPLICANTS_STATUS];
