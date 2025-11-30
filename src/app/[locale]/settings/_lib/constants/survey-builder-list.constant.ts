import {SurveyBuilderListPreviewCriterionFree} from '../components/survey-builder-list/survey-builder-list-preview-criterion-free';
import {SurveyBuilderListPreviewCriterionWeightedQuestion} from '../components/survey-builder-list/survey-builder-list-preview-criterion-weighted-question';
import {SurveyBuilderListPreviewCriterionYesNo} from '../components/survey-builder-list/survey-builder-list-preview-criterion-yes-no';
import {ISurveyBuilderListPreviewCriterionProps} from '../models/survey-builder-list.interface';

export const CRITERIA_TYPES = {
	WEIGHTED_QUESTION: 'weighted_question',
	YES_OR_NO_QUESTION: 'yes_or_no_question',
	FREE_QUESTION: 'free_question'
} as const;

export const PRINT_CSS_CLASSES = {
	HIDE_ON_PRINT: 'hide-on-print',
	PRINT_ONLY: 'print-only'
} as const;

export const SURVEY_BUILDER_LIST_PREVIEW_CRITERION_RENDERERS: Record<
	string,
	React.FC<ISurveyBuilderListPreviewCriterionProps>
> = {
	[CRITERIA_TYPES.WEIGHTED_QUESTION]:
		SurveyBuilderListPreviewCriterionWeightedQuestion,
	[CRITERIA_TYPES.YES_OR_NO_QUESTION]: SurveyBuilderListPreviewCriterionYesNo,
	[CRITERIA_TYPES.FREE_QUESTION]: SurveyBuilderListPreviewCriterionFree
};
