import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {formatDashboardDateParams} from '@dashboard/_lib/utils/dashboard';
import {
	ICandidateAnalyticsPerJobseekerResponse,
	IUseDashboardCandidateAnalyticsPerJobseeker
} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';

export const useDashboardCandidateAnalyticsPerJobseeker = (): IUseDashboardCandidateAnalyticsPerJobseeker => {
	const searchParams = useSearchParams();
	const queryString = convertSearchParamsToQueryString({
		searchParams: Object.fromEntries(
			formatDashboardDateParams(new URLSearchParams(Array.from(searchParams?.entries() || []))).entries()
		)
	});

	const {data, isLoading} = useKbFetch<ICandidateAnalyticsPerJobseekerResponse[]>({
		url: `${API_LINKS.CANDIDATE_ANALYTICS_PER_JOBSEEKER_DATA}?${queryString}`,
		swrOptions: {revalidateOnMount: true}
	});

	return {perJobseekerData: data?.[0], isLoading};
};

export default useDashboardCandidateAnalyticsPerJobseeker;
