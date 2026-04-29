import {FeedbackFormCategoriesFreeQuestions} from '../components/feedback-form/feedback-form-categories-free-questions';
import {FeedbackFormCategoriesWeightedQuestions} from '../components/feedback-form/feedback-form-categories-weighted-questions';
import {FeedbackFormCategoriesYesNoQuestions} from '../components/feedback-form/feedback-form-categories-yes-no-questions';

export const CRITERIA_QUESTION_TYPES = {
	WEIGHTED_QUESTION: 'weighted_question',
	YES_OR_NO_QUESTION: 'yes_or_no_question',
	FREE_QUESTION: 'free_question'
} as const;

export const QUESTION_TYPE_COMPONENTS = {
	[CRITERIA_QUESTION_TYPES.FREE_QUESTION]: FeedbackFormCategoriesFreeQuestions,
	[CRITERIA_QUESTION_TYPES.YES_OR_NO_QUESTION]: FeedbackFormCategoriesYesNoQuestions,
	[CRITERIA_QUESTION_TYPES.WEIGHTED_QUESTION]: FeedbackFormCategoriesWeightedQuestions
} as const;
