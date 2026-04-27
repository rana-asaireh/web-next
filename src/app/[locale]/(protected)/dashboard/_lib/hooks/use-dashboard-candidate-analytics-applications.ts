import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {formatDashboardDateParams} from '@dashboard/_lib/utils/dashboard';
import {
	ICandidateAnalyticsApplicationDataResponse,
	IUseDashboardCandidateAnalyticsApplications
} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';

export const useDashboardCandidateAnalyticsApplications = (): IUseDashboardCandidateAnalyticsApplications => {
	const searchParams = useSearchParams();
	const queryString = convertSearchParamsToQueryString({
		searchParams: Object.fromEntries(
			formatDashboardDateParams(new URLSearchParams(Array.from(searchParams?.entries() || []))).entries()
		)
	});

	const {data: applicationsData, isLoading} = useKbFetch<ICandidateAnalyticsApplicationDataResponse>({
		url: `${API_LINKS.CANDIDATE_ANALYTICS_APPLICATION_DATA}?${queryString}`,
		swrOptions: {revalidateOnMount: true}
	});

	return {applicationsData, isLoading};
};

export default useDashboardCandidateAnalyticsApplications;
