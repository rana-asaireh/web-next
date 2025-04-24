import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {IJbPrimaryFiltersSchema} from '@core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';
import {ITranslateFunction} from '@core/models/translation.interface';
import JbDropdownByApi from '@/core/ui/components/jb-dropdown-by-api/jb-dropdown-by-api';
import {SETTINGS_EMPLOYERS} from '@settings/_lib/constants/api';
import {LOOKUP_LINKS} from '@core/ui/components/jb-inputs/jb-lookup/constants/api';

export const allPublicJobsFilterSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbPrimaryFiltersSchema[] => [
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'jobTitle',
		placeholder: t('job_title_placeholder'),
		accordianLabel: 'job_title'
	},
	{
		inputType: INPUT_TYPE.SELECT,
		name: 'employer',
		accordianLabel: 'employer_name',
		placeholder: t('employer_name_placeholder'),
		isDebounced: true,
		component: JbDropdownByApi,
		fetchByApi: SETTINGS_EMPLOYERS.EMPLOYER_COMPANY_NAMES,
		multiselect: true
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'country',
		accordianLabel: 'country',
		options: [],
		size: 'xs',
		isFilterInput: true,
		valuePath: 'country',
		lookup: {
			key: LOOKUP_LINKS.COUNTRIES
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'city',
		accordianLabel: 'city',
		options: [],
		size: 'xs',
		isFilterInput: true,
		lookup: {
			key: LOOKUP_LINKS.CITIES,
			dependentKey: 'country'
		}
	},
	{
		inputType: INPUT_TYPE.DATE_PICKER,
		name: 'startDate',
		accordianLabel: 'date',
		placeholder: t('date_placeholder'),
		type: 'range'
	}
];
