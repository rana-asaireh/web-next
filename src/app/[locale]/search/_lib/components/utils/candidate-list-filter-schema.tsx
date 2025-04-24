import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {IJbPrimaryFiltersSchema} from '@core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {PRIMARY_FILTER_ACTIONS} from '@/core/constants/filter';

export const getCandidateListFilterSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbPrimaryFiltersSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'country',
			accordianLabel: 'country',
			options: [],
			size: 'xs',
			isFilterInput: true
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'city',
			accordianLabel: 'city',
			options: [],
			size: 'xs',
			isFilterInput: true
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'companyName',
			accordianLabel: 'company_name',
			placeholder: t('enter_company_name'),
			isDebounced: true
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'sector',
			accordianLabel: 'sector',
			options: [],
			size: 'xs',
			isFilterInput: true
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'functionalArea',
			accordianLabel: 'functional_area',
			options: [],
			size: 'xs',
			isFilterInput: true
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'experienceLevel',
			accordianLabel: 'experience_level',
			options: [],
			size: 'xs',
			isFilterInput: true
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'highestEducation',
			accordianLabel: 'highest_education',
			options: [],
			size: 'xs',
			isFilterInput: true
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'language',
			accordianLabel: 'languages',
			options: [],
			size: 'xs',
			isFilterInput: true
		},
		{
			inputType: INPUT_TYPE.RADIO,
			name: 'gradingSystem',
			accordianLabel: 'grading_system',
			options: [],
			affectedFields: [{key: 'grade', index: 9}]
		},
		{
			inputType: INPUT_TYPE.RANGE_SLIDER,
			name: 'grade',
			accordianLabel: 'grading_system_range',
			min: 0,
			max: 100,
			disabled: true,
			showRangeNumberInput: true,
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
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'nationality',
			accordianLabel: 'nationality',
			options: [],
			size: 'xs',
			isFilterInput: true
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'gender',
			accordianLabel: 'gender',
			options: [],
			size: 'xs',
			isFilterInput: true
		},
		{
			inputType: INPUT_TYPE.RANGE_SLIDER,
			name: 'age',
			accordianLabel: 'age',
			min: 0,
			max: 100,
			showRangeNumberInput: true
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'maritalStatus',
			accordianLabel: 'marital_status',
			options: [],
			size: 'xs',
			isFilterInput: true
		}
	];
};
