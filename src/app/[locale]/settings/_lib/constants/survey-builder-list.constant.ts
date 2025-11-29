/**
 * Survey question/criteria types
 * Used for survey builder form validation and criteria configuration
 */
export const CRITERIA_TYPES = {
	WEIGHTED_QUESTION: 'weighted_question',
	YES_OR_NO_QUESTION: 'yes_or_no_question',
	FREE_QUESTION: 'free_question'
} as const;

export type CriteriaType = (typeof CRITERIA_TYPES)[keyof typeof CRITERIA_TYPES];
