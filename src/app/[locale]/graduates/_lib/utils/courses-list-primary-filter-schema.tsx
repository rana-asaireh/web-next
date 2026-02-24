import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export const coursesListPrimaryFilterSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'courseTitle',
		placeholder: t('enter_course_title'),
		isDebounced: true,
		filterConfig: {
			accordianLabel: 'course_title'
		}
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'courseId',
		placeholder: t('enter_course_id'),
		isDebounced: true,
		filterConfig: {
			accordianLabel: 'course_id'
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'locationType',
		options: [],
		size: 'xs',
		isFilterInput: true,
		filterConfig: {
			accordianLabel: 'location_type'
		}
	},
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
		name: 'language',
		options: [],
		size: 'xs',
		isFilterInput: true,
		filterConfig: {
			accordianLabel: 'language'
		}
	},
	{
		inputType: INPUT_TYPE.DATE_PICKER,
		name: 'startDate',
		placeholder: t('select_start_date'),
		type: 'range',
		filterConfig: {
			accordianLabel: 'start_date'
		}
	},
	{
		inputType: INPUT_TYPE.DATE_PICKER,
		name: 'endDate',
		placeholder: t('select_end_date'),
		type: 'range',
		filterConfig: {
			accordianLabel: 'end_date'
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'visibleToJobseeker',
		options: [],
		size: 'xs',
		isFilterInput: true,
		filterConfig: {
			accordianLabel: 'visible_to_candidates'
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'internalHiring',
		options: [],
		size: 'xs',
		isFilterInput: true,
		filterConfig: {
			accordianLabel: 'internal_course'
		}
	}
];
