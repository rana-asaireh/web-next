import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbPrimaryFiltersSchema} from '@bloovo/web-core/ui';

export const jobsListPrimaryFilterSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbPrimaryFiltersSchema[] => [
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
		name: 'byUser',
		accordianLabel: 'by_users',
		options: [],
		size: 'xs',
		isFilterInput: true
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'jobType',
		accordianLabel: 'job_type',
		options: [],
		size: 'xs',
		isFilterInput: true
	},
	{
		inputType: INPUT_TYPE.NUMBER,
		name: 'jobPostNumber',
		accordianLabel: 'position_id',
		placeholder: t('position_id_placeholder'),
		min: 1,
		isDebounced: true
	},
	{
		inputType: INPUT_TYPE.DATE_PICKER,
		name: 'publishedDate',
		accordianLabel: 'published_date',
		placeholder: t('published_date_placeholder'),
		type: 'range'
	},
	{
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'status',
		accordianLabel: 'status',
		options: [],
		size: 'xs',
		isFilterInput: true
	}
];
