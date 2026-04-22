import {useSearchParams} from 'next/navigation';
import {useFormContext, useWatch} from 'react-hook-form';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {IDashboardFormData, IDashboardJobRequisitionCalculation} from '@dashboard/_lib/models/dashboard.interface';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {JOB_REQUISITION_TIME_TYPES} from '@dashboard/_lib/constants/constants';

export const useDashboardJobRequisitionsCalculation = (): {
	calculationData: IDashboardJobRequisitionCalculation | undefined;
	isLoading: boolean;
} => {
	const searchParams = useSearchParams();
	const {control} = useFormContext<IDashboardFormData>();
	const [rawSelectedJobsType, rawJobPost] = useWatch({control, name: ['selectedJobsType', 'job_post']});
	const selectedJobsType = (rawSelectedJobsType as string) || JOB_REQUISITION_TIME_TYPES.ALL_JOBS;
	const jobPost = (rawJobPost as string) || '';

	const baseParams = Object.fromEntries(
		Array.from(searchParams?.entries() || []).filter(([key]) => key !== 'selectedJobsType' && key !== 'job_post')
	);

	const queryString = convertSearchParamsToQueryString({
		searchParams: {
			...baseParams,
			selectedJobsType,
			...(jobPost ? {job_post: jobPost} : {})
		}
	});

	const {data: calculationData, isLoading} = useKbFetch<IDashboardJobRequisitionCalculation>({
		url: `${API_LINKS.JOB_REQUISITIONS_CALCULATION}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	return {
		calculationData,
		isLoading
	};
};

export default useDashboardJobRequisitionsCalculation;
