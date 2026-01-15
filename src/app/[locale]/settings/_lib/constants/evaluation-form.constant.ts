import {CRITERIA_QUESTION_TYPES} from './feedback-form.constant';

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

export const sampleEvaluationFormCategories = [
	{
		_id: '1',
		name: 'Technical Skills',
		criteria: [
			{_id: 'c1', display_name: 'JavaScript Proficiency', type: CRITERIA_QUESTION_TYPES.YES_OR_NO_QUESTION},
			{
				_id: 'c2',
				display_name: 'React Knowledge',
				type: CRITERIA_QUESTION_TYPES.WEIGHTED_QUESTION,
				weight: 100
			}
		],
		weight: 50
	},
	{
		_id: '2',
		name: 'Soft Skills',
		criteria: [
			{
				_id: 'c3',
				display_name: 'Communication',
				type: CRITERIA_QUESTION_TYPES.WEIGHTED_QUESTION,
				weight: 100
			},
			{_id: 'c4', display_name: 'Problem Solving', type: CRITERIA_QUESTION_TYPES.YES_OR_NO_QUESTION}
		],
		weight: 50
	}
];

export const sampleEvaluationFormMarkingCriteria = [
	{name: 'Excellent', value: 100},
	{name: 'Good', value: 80},
	{name: 'Fair', value: 60},
	{name: 'Poor', value: 40},
	{name: 'Very Poor', value: 20}
];

export const sampleEvaluationFormRecommendationOptions = [
	{name: 'Strongly Recommend'},
	{name: 'Recommend'},
	{name: 'Maybe'},
	{name: 'Not Recommend'}
];

export const sampleEvaluationFormTitle = 'Interview Evaluation Form';
