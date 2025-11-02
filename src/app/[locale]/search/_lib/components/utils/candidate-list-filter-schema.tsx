import {INPUT_TYPE, PRIMARY_FILTER_ACTIONS} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export const getCandidateListFilterSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'country',
			options: [],
			size: 'xs',
			isFilterInput: true,
			filterConfig: {
				accordianLabel: 'country'
			}
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'city',
			options: [],
			size: 'xs',
			isFilterInput: true,
			filterConfig: {
				accordianLabel: 'city'
			}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'companyName',
			placeholder: t('enter_company_name'),
			isDebounced: true,
			filterConfig: {
				accordianLabel: 'company_name'
			}
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'sector',
			options: [],
			size: 'xs',
			isFilterInput: true,
			filterConfig: {
				accordianLabel: 'sector'
			}
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'functionalArea',
			options: [],
			size: 'xs',
			isFilterInput: true,
			filterConfig: {
				accordianLabel: 'functional_area'
			}
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'experienceLevel',
			options: [],
			size: 'xs',
			isFilterInput: true,
			filterConfig: {
				accordianLabel: 'experience_level'
			}
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'highestEducation',
			options: [],
			size: 'xs',
			isFilterInput: true,
			filterConfig: {
				accordianLabel: 'highest_education'
			}
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'language',
			options: [],
			size: 'xs',
			isFilterInput: true,
			filterConfig: {
				accordianLabel: 'languages'
			}
		},
		{
			inputType: INPUT_TYPE.RADIO,
			name: 'gradingSystem',
			options: [],
			filterConfig: {
				accordianLabel: 'grading_system',
				affectedFields: [{key: 'grade', index: 9}]
			}
		},
		{
			inputType: INPUT_TYPE.RANGE_SLIDER,
			name: 'grade',
			min: 0,
			max: 100,
			disabled: true,
			showRangeNumberInput: true,
			filterConfig: {
				accordianLabel: 'grading_system_range',
				actions: [
					{
						name: PRIMARY_FILTER_ACTIONS.ENABLE_AND_SET_MAX_MIN,
						params: {affectingField: 'gradingSystem'}
					},
					{
						name: PRIMARY_FILTER_ACTIONS.RESET_FIELD,
						params: {affectingField: 'gradingSystem'}
					}
				]
			}
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'nationality',
			options: [],
			size: 'xs',
			isFilterInput: true,
			filterConfig: {
				accordianLabel: 'nationality'
			}
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'gender',
			options: [],
			size: 'xs',
			isFilterInput: true,
			filterConfig: {
				accordianLabel: 'gender'
			}
		},
		{
			inputType: INPUT_TYPE.RANGE_SLIDER,
			name: 'age',
			min: 0,
			max: 100,
			showRangeNumberInput: true,
			filterConfig: {
				accordianLabel: 'age'
			}
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'maritalStatus',
			options: [],
			size: 'xs',
			isFilterInput: true,
			filterConfig: {
				accordianLabel: 'marital_status'
			}
		}
	];
};
