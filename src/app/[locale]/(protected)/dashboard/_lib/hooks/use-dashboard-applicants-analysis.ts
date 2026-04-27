import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardApplicantsAnalysis,
	IUseDashboardApplicantsAnalysis
} from '@dashboard/_lib/models/dashboard-applicants-analysis.interface';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {formatDashboardDateParams} from '@dashboard/_lib/utils/dashboard';

export const useDashboardApplicantsAnalysis = (): IUseDashboardApplicantsAnalysis => {
	const searchParams = useSearchParams();
	const queryString = convertSearchParamsToQueryString({
		searchParams: Object.fromEntries(
			formatDashboardDateParams(new URLSearchParams(Array.from(searchParams?.entries() || []))).entries()
		)
	});

	const {data: applicantsAnalysisData, isLoading} = useKbFetch<IDashboardApplicantsAnalysis>({
		url: `${API_LINKS.APPLICANTS_ANALYSIS}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	return {
		applicantsAnalysisData,
		isLoading
	};
};

export default useDashboardApplicantsAnalysis;
