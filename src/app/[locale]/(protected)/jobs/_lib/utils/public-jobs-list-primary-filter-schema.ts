import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const publicJobsListPrimaryFilterSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'country',
			placeholder: t('select'),
			multiselect: true,
			SWRConfig,
			options: [],
			filterConfig: {
				accordianLabel: 'country',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'sector',
			placeholder: t('select'),
			multiselect: true,
			SWRConfig,
			options: [],
			filterConfig: {
				accordianLabel: 'sector',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'functionalArea',
			placeholder: t('select'),
			multiselect: true,
			SWRConfig,
			options: [],
			filterConfig: {
				accordianLabel: 'functional_area',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'org_structure',
			placeholder: t('select'),
			multiselect: true,
			SWRConfig,
			options: [],
			filterConfig: {
				accordianLabel: 'organization_structure',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'experience_level',
			placeholder: t('select'),
			multiselect: true,
			SWRConfig,
			options: [],
			filterConfig: {
				accordianLabel: 'experience_level',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'highest_education',
			placeholder: t('select'),
			multiselect: true,
			SWRConfig,
			options: [],
			filterConfig: {
				accordianLabel: 'highest_education',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.RANGE_SLIDER,
			name: 'years_of_experience',
			min: 0,
			max: 50,
			rangeNameFrom: 'years_of_experience_from',
			rangeNameTo: 'years_of_experience_to',
			filterConfig: {
				accordianLabel: 'year_of_experience'
			}
		},
		{
			inputType: INPUT_TYPE.RANGE_SLIDER,
			name: 'salary',
			min: 0,
			max: 50000,
			rangeNameFrom: 'expected_monthly_salary_from',
			rangeNameTo: 'expected_monthly_salary_to',
			filterConfig: {
				accordianLabel: 'expected_monthly_salary'
			}
		}
	];
};
