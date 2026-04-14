import {
	IEvaluationFormMarkingCriteria,
	IEvaluationFormRecommendationOption
} from '@settings/_lib/models/evaluation-form.interface';
import {CRITERIA_QUESTION_TYPES} from '@settings/_lib/constants/feedback-form.constant';
import {ISurveyCategoryWithCriteria} from '@settings/_lib/models/feedback-form.interface';

export const EVALUATION_FORM_VARIABLES = [
	'${logo}',
	'${company_name}',
	'${content}',
	'${candidate_name}',
	'${candidate_reference_no}',
	'${interviewers}',
	'${list_of_approvers}',
	'${Saudi_ID}',
	'${position_id}',
	'${position_title}',
	'${level}',
	'${Job_Title}',
	'${Department}',
	'${Sector}',
	'${Job_Grade}',
	'${Candidate_Application_Id}'
];

export const sampleEvaluationFormCategories: ISurveyCategoryWithCriteria[] = [
	{
		_id: '1',
		name: 'Weighted questions',
		weight: 30,
		criteria: [
			{
				_id: 'Q1',
				display_name: 'Question 1',
				type: CRITERIA_QUESTION_TYPES.WEIGHTED_QUESTION,
				weight: 30
			},
			{
				_id: 'Q2',
				display_name: 'Question 2',
				type: CRITERIA_QUESTION_TYPES.WEIGHTED_QUESTION,
				weight: 30
			},
			{
				_id: 'Q3',
				display_name: 'Question 3',
				type: CRITERIA_QUESTION_TYPES.WEIGHTED_QUESTION,
				weight: 40
			}
		]
	},
	{
		_id: '2',
		name: 'Yes or no questions',
		weight: 30,
		criteria: [
			{
				_id: 'Q1',
				display_name: 'Question 1',
				type: CRITERIA_QUESTION_TYPES.YES_OR_NO_QUESTION
			},
			{
				_id: 'Q2',
				display_name: 'Question 2',
				type: CRITERIA_QUESTION_TYPES.YES_OR_NO_QUESTION
			},
			{
				_id: 'Q3',
				display_name: 'Question 3',
				type: CRITERIA_QUESTION_TYPES.YES_OR_NO_QUESTION
			}
		]
	},
	{
		_id: '3',
		name: 'Free questions',
		number_of_free_questions: 3,
		weight: 40,
		criteria: [
			{
				_id: 'Q1',
				display_name: 'Question 1',
				type: CRITERIA_QUESTION_TYPES.FREE_QUESTION
			},
			{
				_id: 'Q2',
				display_name: 'Question 2',
				type: CRITERIA_QUESTION_TYPES.FREE_QUESTION
			},
			{
				_id: 'Q3',
				display_name: 'Question 3',
				type: CRITERIA_QUESTION_TYPES.FREE_QUESTION
			}
		]
	}
];

export const sampleEvaluationFormMarkingCriteria: IEvaluationFormMarkingCriteria[] = [
	{
		name: 'Low',
		value: 20
	},
	{
		name: 'Mid',
		value: 50
	},
	{
		name: 'High',
		value: 100
	}
];

export const sampleEvaluationFormRecommendationOptions: IEvaluationFormRecommendationOption[] = [
	{name: 'Strongly Recommend'},
	{name: 'Recommend'},
	{name: 'Maybe'},
	{name: 'Not Recommend'}
];

export const sampleEvaluationFormTitle = 'Interview Evaluation Form';

export const DEFAULT_EVALUATION_FORM_SCORE = 100;
export const CRITERIA_TYPES = {
	WEIGHTED_QUESTION: 'weighted_question',
	YES_OR_NO_QUESTION: 'yes_or_no_question',
	FREE_QUESTION: 'free_question'
} as const;
