import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {IJbPrimaryFiltersSchema} from '@/core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';
import {getJobStatusId} from '@jobs/_lib/utils/job-submit';
import {IJbOption} from '@core/ui/components/models/input-base.interface';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';

export const getJobsAdminFilterFormSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbPrimaryFiltersSchema[] => {
	return [
		{
			name: 'jobTitle',
			placeholder: t('job_name'),
			inputType: INPUT_TYPE.TEXT,
			columnsSpan: {lg: 6},
			accordianLabel: 'job_name'
		},
		{
			name: 'jobPostId',
			inputType: INPUT_TYPE.TEXT,
			columnsSpan: {lg: 6},
			accordianLabel: 'job_id',
			placeholder: t('job_id')
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'publishingCompany',
			accordianLabel: 'publishing_company',
			size: 'xs',
			isFilterInput: true
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'country',
			accordianLabel: 'country',
			size: 'xs',
			isFilterInput: true
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'city',
			accordianLabel: 'city',
			size: 'xs',
			isFilterInput: true
		},
		{
			name: 'sector',
			accordianLabel: 'sector',
			placeholder: t('sector'),
			inputType: INPUT_TYPE.CHECKBOX,
			isFilterInput: true,
			size: 'xs'
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'functionalArea',
			accordianLabel: 'functional_area',
			placeholder: t('functional_area'),
			isFilterInput: true,
			size: 'xs'
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'jobType',
			accordianLabel: 'job_type',
			placeholder: t('job_type'),
			isFilterInput: true,
			size: 'xs'
		}
	];
};
export const getJobsStatusOptions = ({
	t,
	jobStatus
}: {
	t: ITranslateFunction;
	jobStatus?: ITranslatedEntity[];
}): IJbOption[] => {
	return [
		{id: 'all', value: 'null', label: t('all')},
		{
			id: 'published',
			value: getJobStatusId({jobStatus, statusName: 'Published'}),
			label: t('published')
		},
		{
			id: 'expired',
			value: getJobStatusId({jobStatus, statusName: 'Expired'}),
			label: t('expired')
		}
	];
};
