import {useFormContext, useWatch} from 'react-hook-form';
import {useTranslations, useLocale} from 'next-intl';
import {JOB_REQUISITION_TIME_TYPES} from '@dashboard/_lib/constants/constants';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {getDashboardRequisitionFilterSchema} from '@dashboard/_lib/utils/dashboard-job-requisitions-filter-schema';
import {IUseDashboardJobRequisitionsFilter} from '@dashboard/_lib/models/dashboard-job-requisitions.interface';

const useDashboardJobRequisitionsFilter = (): IUseDashboardJobRequisitionsFilter => {
	const t = useTranslations('dashboard');
	const locale = useLocale();
	const {setValue, control} = useFormContext<IDashboardFormData>();
	const {ALL_JOBS} = JOB_REQUISITION_TIME_TYPES;

	const selectedJobsType =
		(useWatch({
			control,
			name: 'selectedJobsType'
		}) as string) || ALL_JOBS;

	const handleRadioChange = ({inputValue}: {inputValue: string}): void => {
		setValue('selectedJobsType', inputValue);

		if (inputValue === ALL_JOBS) {
			setValue('job_post', '');
		}
	};

	const handleJobChange = ({inputValue}: {inputValue: string}): void => {
		setValue('job_post', inputValue);
	};

	const filterSchema = getDashboardRequisitionFilterSchema({
		t,
		locale,
		selectedJobsType
	});

	return {
		filterSchema,
		isLoading: false,
		handleRadioChange,
		handleJobChange
	};
};

export default useDashboardJobRequisitionsFilter;
