import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {getLookupDropdownConfig} from '@settings/_lib/utils/lookups';

export const getJobSeekerAllCoursesFilters = ({t, locale}: {t: ITranslateFunction; locale: string}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'title',
		placeholder: t('enter'),
		isDebounced: true,
		filterConfig: {
			accordianLabel: 'course_title'
		}
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'job_code',
		placeholder: t('enter'),
		isDebounced: true,
		filterConfig: {
			accordianLabel: 'course_id'
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'location_type',
		placeholder: t('select'),
		multiselect: true,
		searchable: false,
		isFilterInput: true,
		SWRConfig,
		filterConfig: {
			accordianLabel: 'location_type'
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'country',
		placeholder: t('select'),
		multiselect: true,
		SWRConfig,
		filterConfig: {
			accordianLabel: 'country',
			isFilterInput: true
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'city',
		placeholder: t('select'),
		multiselect: true,
		SWRConfig,
		filterConfig: {
			accordianLabel: 'city',
			isFilterInput: true
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'sector',
		placeholder: t('select'),
		multiselect: true,
		searchable: true,
		isFilterInput: true,
		...getLookupDropdownConfig({lookupValue: 'sectors', locale}),
		filterConfig: {
			accordianLabel: 'sector'
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'language',
		placeholder: t('select'),
		multiselect: true,
		searchable: true,
		isFilterInput: true,
		...getLookupDropdownConfig({lookupValue: 'languages', locale}),
		filterConfig: {
			accordianLabel: 'language'
		}
	}
];

export const coursesListPrimaryFilterSchema = ({t, locale}: {t: ITranslateFunction; locale: string}): InputSchema[] => [
	...getJobSeekerAllCoursesFilters({t, locale}),
	{
		inputType: INPUT_TYPE.DATE_PICKER,
		name: 'start_date',
		placeholder: t('select'),
		outputDateFormatPattern: 'YYYY-MM-DD',
		type: 'range',
		isDebounced: true,
		rangeNameFrom: 'start_date_from',
		rangeNameTo: 'start_date_to',
		filterConfig: {
			accordianLabel: 'start_date'
		}
	},
	{
		inputType: INPUT_TYPE.DATE_PICKER,
		name: 'end_date',
		placeholder: t('select'),
		outputDateFormatPattern: 'YYYY-MM-DD',
		type: 'range',
		isDebounced: true,
		rangeNameFrom: 'end_date_from',
		rangeNameTo: 'end_date_to',
		filterConfig: {
			accordianLabel: 'end_date'
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'visible_to_jobseeker',
		placeholder: t('select'),
		multiselect: true,
		searchable: false,
		isFilterInput: true,
		SWRConfig,
		options: [
			{id: 'true', label: t('yes'), value: 'true'},
			{id: 'false', label: t('no'), value: 'false'}
		],
		filterConfig: {
			accordianLabel: 'visible_to_candidates'
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'internal_hiring',
		placeholder: t('select'),
		multiselect: true,
		searchable: false,
		isFilterInput: true,
		SWRConfig,
		filterConfig: {
			accordianLabel: 'internal_course'
		}
	}
];
