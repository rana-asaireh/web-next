import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardApplicantsAnalysis,
	IUseDashboardApplicantsAnalysis
} from '@dashboard/_lib/models/dashboard-applicants-analysis.interface';

export const useDashboardApplicantsAnalysis = (): IUseDashboardApplicantsAnalysis => {
	const searchParams = useSearchParams();
	const queryString = new URLSearchParams(Array.from(searchParams?.entries() || [])).toString();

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
