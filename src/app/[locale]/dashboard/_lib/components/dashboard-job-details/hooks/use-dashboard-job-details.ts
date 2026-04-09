import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardJobBreakdown,
	IUseDashboardJobDetails
} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';

export const useDashboardJobDetails = (): IUseDashboardJobDetails => {
	const searchParams = useSearchParams();
	const queryString = new URLSearchParams(Array.from(searchParams?.entries() || [])).toString();

	const {data, isLoading} = useKbFetch<IDashboardJobBreakdown>({
		url: `${API_LINKS.JOBS_BREAKDOWN}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	return {data, isLoading};
};

export default useDashboardJobDetails;
