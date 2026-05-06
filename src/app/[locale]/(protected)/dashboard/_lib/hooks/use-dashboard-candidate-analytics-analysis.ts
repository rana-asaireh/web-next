import {useWatch} from 'react-hook-form';
import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {
	ICandidateAnalyticsAnalysisResponse,
	IUseDashboardCandidateAnalyticsAnalysis
} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';
import {resolveCandidateAnalyticsParams} from '@dashboard/_lib/utils/dashboard-candidate-analytics';

export const useDashboardCandidateAnalyticsAnalysis = (): IUseDashboardCandidateAnalyticsAnalysis => {
	const searchParams = useSearchParams();
	const candidate_year = useWatch({name: 'candidate_year'}) as string | undefined;

	const queryString = convertSearchParamsToQueryString({
		searchParams: resolveCandidateAnalyticsParams({
			searchParams: searchParams ? new URLSearchParams(searchParams.toString()) : null,
			candidate_year: candidate_year as string
		})
	});

	const {data: analysisData, isLoading} = useKbFetch<ICandidateAnalyticsAnalysisResponse>({
		url: `${API_LINKS.CANDIDATE_ANALYTICS_JOBSEEKER_ANALYSIS}?${queryString}`
	});

	return {analysisData, isLoading};
};

export default useDashboardCandidateAnalyticsAnalysis;
