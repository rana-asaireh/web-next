import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export const coursesListPrimaryFilterSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'title',
		placeholder: t('enter_course_title'),
		isDebounced: true,
		filterConfig: {
			accordianLabel: 'course_title'
		}
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'course_id',
		placeholder: t('enter_course_id'),
		isDebounced: true,
		filterConfig: {
			accordianLabel: 'course_id'
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'location_type',
		size: 'xs',
		filterConfig: {
			isFilterInput: true,
			accordianLabel: 'location_type'
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'country',
		size: 'xs',
		filterConfig: {
			isFilterInput: true,
			accordianLabel: 'country'
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'city',
		size: 'xs',
		filterConfig: {
			isFilterInput: true,
			accordianLabel: 'city'
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'sector',
		size: 'xs',
		filterConfig: {
			isFilterInput: true,
			accordianLabel: 'sector'
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'language',
		size: 'xs',
		filterConfig: {
			isFilterInput: true,
			accordianLabel: 'language'
		}
	},
	{
		inputType: INPUT_TYPE.DATE_PICKER,
		name: 'start_date',
		placeholder: t('select_start_date'),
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
		placeholder: t('select_end_date'),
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
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'visible_to_jobseeker',
		size: 'xs',
		options: [
			{id: 'true', label: t('yes'), value: 'true'},
			{id: 'false', label: t('no'), value: 'false'}
		],
		filterConfig: {
			isFilterInput: true,
			accordianLabel: 'visible_to_candidates'
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'internal_hiring',
		size: 'xs',
		filterConfig: {
			isFilterInput: true,
			accordianLabel: 'internal_course'
		}
	}
];
