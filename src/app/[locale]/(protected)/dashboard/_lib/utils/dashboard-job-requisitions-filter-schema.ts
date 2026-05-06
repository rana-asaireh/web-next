import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, IKbOption} from '@bloovo/web-core/ui';
import {JOB_REQUISITION_TIME_TYPES} from '@dashboard/_lib/constants/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {IJobRecord} from '@dashboard/_lib/models/dashboard-recruitment-conversions.interface';
import {API_LINKS} from '@dashboard/_lib/constants/api';

export const getDashboardRequisitionFilterSchema = ({
	t,
	locale,
	selectedJobsType
}: {
	t: ITranslateFunction;
	locale: string;
	selectedJobsType: string;
}): InputSchema[] => {
	const {ALL_JOBS, SINGLE_JOBS} = JOB_REQUISITION_TIME_TYPES;

	const schema: InputSchema[] = [
		{
			name: 'selectedJobsType',
			inputType: INPUT_TYPE.RADIO,
			options: [
				{id: 'all_jobs', label: t('all_jobs'), value: ALL_JOBS},
				{id: 'single_jobs', label: t('single_jobs'), value: SINGLE_JOBS}
			],
			direction: 'row'
		}
	];

	if (selectedJobsType === SINGLE_JOBS) {
		schema.push({
			name: 'job_post',
			placeholder: t('selected_jobs'),
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			searchable: true,
			clearable: true,
			dropdownConfig: {
				api: API_LINKS.JOB_REQUISITIONS_JOBS_TITLES
			},
			options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
				const jobs = (data as IJobRecord[]) || [];

				return jobs.map((job) => {
					const {_id, basic_details} = job ?? {};

					return {
						id: _id,
						value: _id,
						label:
							getFieldTranslation({field: job, translationKey: 'job_title', locale}) ||
							basic_details?.title ||
							_id
					};
				});
			}
		});
	}

	return schema;
};
