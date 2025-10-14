import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {LOOKUP_LINKS} from '@bloovo/web-core/inputs';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export const allPublicJobsFilterSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'jobTitle',
		placeholder: t('job_title_placeholder'),
		filterConfig: {
			accordianLabel: 'job_title'
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'country',
		options: [],
		size: 'xs',
		isFilterInput: true,
		valuePath: 'country',
		lookup: {
			key: LOOKUP_LINKS.COUNTRIES
		},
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
		lookup: {
			key: LOOKUP_LINKS.CITIES,
			dependentKey: 'country'
		},
		filterConfig: {
			accordianLabel: 'city'
		}
	},
	{
		inputType: INPUT_TYPE.DATE_PICKER,
		name: 'startDate',
		placeholder: t('date_placeholder'),
		type: 'range',
		filterConfig: {
			accordianLabel: 'date'
		}
	}
];
