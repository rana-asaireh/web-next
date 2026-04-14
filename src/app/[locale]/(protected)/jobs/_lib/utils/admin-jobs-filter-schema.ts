import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, ITranslatedEntity, IKbOption} from '@bloovo/web-core/ui';
import {getJobStatusId} from '@jobs/_lib/utils/job-submit';

export const getJobsAdminFilterFormSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			name: 'jobTitle',
			placeholder: t('job_name'),
			inputType: INPUT_TYPE.TEXT,
			columnsSpan: {lg: 6},
			filterConfig: {
				accordianLabel: 'job_name'
			}
		},
		{
			name: 'jobPostId',
			inputType: INPUT_TYPE.TEXT,
			columnsSpan: {lg: 6},
			placeholder: t('job_id'),
			filterConfig: {
				accordianLabel: 'job_id'
			}
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'publishingCompany',
			size: 'xs',
			filterConfig: {
				accordianLabel: 'publishing_company',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'country',
			size: 'xs',
			filterConfig: {
				accordianLabel: 'country',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'city',
			size: 'xs',
			filterConfig: {
				accordianLabel: 'city',
				isFilterInput: true
			}
		},
		{
			name: 'sector',
			placeholder: t('sector'),
			inputType: INPUT_TYPE.CHECKBOX,
			size: 'xs',
			filterConfig: {
				accordianLabel: 'sector',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'functionalArea',
			placeholder: t('functional_area'),
			size: 'xs',
			filterConfig: {
				accordianLabel: 'functional_area',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'jobType',
			placeholder: t('job_type'),
			size: 'xs',
			filterConfig: {
				accordianLabel: 'job_type',
				isFilterInput: true
			}
		}
	];
};
export const getJobsStatusOptions = ({
	t,
	jobStatus
}: {
	t: ITranslateFunction;
	jobStatus?: ITranslatedEntity[];
}): IKbOption[] => {
	return [
		{id: 'all', value: 'null', label: t('all')},
		...(getJobStatusId({jobStatus, statusName: 'Published'})
			? [
					{
						id: 'published',
						value:
							getJobStatusId({
								jobStatus,
								statusName: 'Published'
							}) ?? '',
						label: t('published')
					}
				]
			: []),
		...(getJobStatusId({jobStatus, statusName: 'Draft'})
			? [
					{
						id: 'expired',
						value:
							getJobStatusId({
								jobStatus,
								statusName: 'Expired'
							}) ?? '',
						label: t('expired')
					}
				]
			: [])
	];
};
