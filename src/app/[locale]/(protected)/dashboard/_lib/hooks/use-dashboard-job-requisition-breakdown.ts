import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {IDashboardJobRequisitionBreakdown} from '@dashboard/_lib/models/dashboard-job-requisitions.interface';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';

export const useDashboardJobRequisitionBreakdown = (): {
	breakdownData: IDashboardJobRequisitionBreakdown | undefined;
	isLoading: boolean;
} => {
	const searchParams = useSearchParams();
	const queryString = convertSearchParamsToQueryString({
		searchParams: Object.fromEntries(searchParams?.entries() || [])
	});

	const {data: breakdownData, isLoading} = useKbFetch<IDashboardJobRequisitionBreakdown>({
		url: `${API_LINKS.JOB_REQUISITIONS_BREAKDOWN}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	return {
		breakdownData,
		isLoading
	};
};

export default useDashboardJobRequisitionBreakdown;
