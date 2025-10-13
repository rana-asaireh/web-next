import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export const jobsListPrimaryFilterSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'country',
		options: [],
		size: 'xs',
		filterConfig: {
			accordianLabel: 'country',
			isFilterInput: true
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'city',
		options: [],
		size: 'xs',
		filterConfig: {
			accordianLabel: 'city',
			isFilterInput: true
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'sector',
		options: [],
		size: 'xs',
		filterConfig: {
			accordianLabel: 'sector',
			isFilterInput: true
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'functionalArea',
		options: [],
		size: 'xs',
		filterConfig: {
			accordianLabel: 'functional_area',
			isFilterInput: true
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'byUser',
		options: [],
		size: 'xs',
		filterConfig: {
			accordianLabel: 'by_users',
			isFilterInput: true
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'jobType',
		options: [],
		size: 'xs',
		filterConfig: {
			accordianLabel: 'job_type',
			isFilterInput: true
		}
	},
	{
		inputType: INPUT_TYPE.NUMBER,
		name: 'jobPostNumber',
		placeholder: t('position_id_placeholder'),
		min: 1,
		isDebounced: true,
		filterConfig: {
			accordianLabel: 'position_id'
		}
	},
	{
		inputType: INPUT_TYPE.DATE_PICKER,
		name: 'publishedDate',
		placeholder: t('published_date_placeholder'),
		type: 'range',
		filterConfig: {
			accordianLabel: 'published_date'
		}
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'status',
		options: [],
		size: 'xs',
		filterConfig: {
			accordianLabel: 'status',
			isFilterInput: true
		}
	}
];
