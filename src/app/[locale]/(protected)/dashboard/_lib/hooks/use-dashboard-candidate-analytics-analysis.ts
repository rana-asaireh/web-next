import {useFormContext, useWatch} from 'react-hook-form';
import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {
	ICandidateAnalyticsAnalysisResponse,
	IUseDashboardCandidateAnalyticsAnalysis
} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';
import {formatDashboardDateParams} from '@dashboard/_lib/utils/dashboard';

export const useDashboardCandidateAnalyticsAnalysis = (): IUseDashboardCandidateAnalyticsAnalysis => {
	const searchParams = useSearchParams();
	const {control} = useFormContext<IDashboardFormData>();
	const candidate_year = useWatch({control, name: 'candidate_year'}) as string | undefined;

	const formattedParams = formatDashboardDateParams(new URLSearchParams(Array.from(searchParams?.entries() || [])));

	const queryString = convertSearchParamsToQueryString({
		searchParams: {
			...Object.fromEntries(formattedParams.entries()),
			...(candidate_year && {year: candidate_year})
		}
	});

	const {data: analysisData, isLoading} = useKbFetch<ICandidateAnalyticsAnalysisResponse>({
		url: `${API_LINKS.CANDIDATE_ANALYTICS_JOBSEEKER_ANALYSIS}?${queryString}`,
		swrOptions: {revalidateOnMount: true}
	});

	return {analysisData, isLoading};
};

export default useDashboardCandidateAnalyticsAnalysis;
