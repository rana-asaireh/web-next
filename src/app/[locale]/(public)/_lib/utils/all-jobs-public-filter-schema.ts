import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {LOOKUP_LINKS} from '@bloovo/web-core/inputs';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbPrimaryFiltersSchema} from '@bloovo/web-core/ui';

export const allPublicJobsFilterSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbPrimaryFiltersSchema[] => [
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'jobTitle',
		placeholder: t('job_title_placeholder'),
		accordianLabel: 'job_title'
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
