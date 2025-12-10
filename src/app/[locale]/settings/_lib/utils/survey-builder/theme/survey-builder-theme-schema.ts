import {
	ISurveyBuilderThemePreviewCategory,
	ISurveyBuilderThemePreviewMarkingCriterion
} from '@settings/_lib/models/survey-builder-themes.interface';

export const SURVEY_QUESTION_TYPES = {
	WEIGHTED_QUESTION: 'weighted_question',
	YES_NO_QUESTION: 'yes_or_no_question',
	FREE_QUESTION: 'free_question'
} as const;

export const generatePreviewLayoutCategories = (): ISurveyBuilderThemePreviewCategory[] => {
	return [
		{
			_id: '1',
			name: 'Weighted questions',
			number_of_free_questions: 0,
			weight: 30,
			criteria: [
				{
					_id: 'Q1',
					display_name: 'Question 1',
					type: SURVEY_QUESTION_TYPES.WEIGHTED_QUESTION,
					weight: 1
				},
				{
					_id: 'Q2',
					display_name: 'Question 2',
					type: SURVEY_QUESTION_TYPES.WEIGHTED_QUESTION,
					weight: 1
				},
				{
					_id: 'Q3',
					display_name: 'Question 3',
					type: SURVEY_QUESTION_TYPES.WEIGHTED_QUESTION,
					weight: 1
				}
			]
		},
		{
			_id: '2',
			name: 'Yes or no questions',
			number_of_free_questions: 0,
			weight: 30,
			criteria: [
				{
					_id: 'Q1',
					display_name: 'Question 1',
					type: SURVEY_QUESTION_TYPES.YES_NO_QUESTION,
					weight: 1
				},
				{
					_id: 'Q2',
					display_name: 'Question 2',
					type: SURVEY_QUESTION_TYPES.YES_NO_QUESTION,
					weight: 1
				},
				{
					_id: 'Q3',
					display_name: 'Question 3',
					type: SURVEY_QUESTION_TYPES.YES_NO_QUESTION,
					weight: 1
				}
			]
		},
		{
			_id: '3',
			name: 'Free questions',
			number_of_free_questions: 3,
			weight: 30,
			criteria: [
				{
					type: SURVEY_QUESTION_TYPES.FREE_QUESTION
				},
				{
					type: SURVEY_QUESTION_TYPES.FREE_QUESTION
				},
				{
					type: SURVEY_QUESTION_TYPES.FREE_QUESTION
				}
			]
		}
	];
};

/**
 * Generates preview marking criteria for survey theme preview.
 * Returns mock marking criteria to demonstrate the theme.
 */
export const generatePreviewLayoutMarkingCriteria = (): ISurveyBuilderThemePreviewMarkingCriterion[] => {
	return [
		{
			name: 'Low',
			value: 1
		},
		{
			name: 'Mid',
			value: 2
		},
		{
			name: 'Hight',
			value: 3
		}
	];
};

/**
 * Parses the `isRadio` variable from theme content.
 * Based on Angular implementation: checks for `isRadio [true|false]` pattern in theme CSS.
 * When `isRadio` is true, questions render as button-style radios.
 * When `isRadio` is false, questions render as normal radio buttons.
 *
 * @param themeContent - The CSS theme content string
 * @returns boolean indicating whether to use button-style radios (true) or normal radios (false). Defaults to true.
 */
export const parseIsRadioFromTheme = (themeContent: string): boolean => {
	if (!themeContent) {
		return true; // Default to button-style radios
	}
	// Match pattern: isRadio true or isRadio false
	const isRadioMatch = themeContent.match(/isRadio\s+(true|false)/i);
	if (isRadioMatch && isRadioMatch.length > 1) {
		return isRadioMatch[1].toLowerCase() === 'true';
	}

	return true; // Default to button-style radios if not found
};
