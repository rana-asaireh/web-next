import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardJobBreakdown,
	IUseDashboardJobDetails
} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';
import {IDashboardApplicantsAnalysis} from '@dashboard/_lib/models/dashboard-applicants-analysis.interface';
import {formatDashboardDateParams} from '@dashboard/_lib/utils/dashboard';

export const useDashboardJobDetails = (): IUseDashboardJobDetails => {
	const searchParams = useSearchParams();
	const queryString = formatDashboardDateParams(
		new URLSearchParams(Array.from(searchParams?.entries() || []))
	).toString();

	const {data: jobsBreakdownData, isLoading: isLoadingJobs} = useKbFetch<IDashboardJobBreakdown>({
		url: `${API_LINKS.JOBS_BREAKDOWN}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	const {data: applicantsAnalysisData, isLoading: isLoadingApplicants} = useKbFetch<IDashboardApplicantsAnalysis>({
		url: `${API_LINKS.APPLICANTS_ANALYSIS}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	const mergedData = jobsBreakdownData
		? {
				...jobsBreakdownData,
				total_number_of_transfer: applicantsAnalysisData?.total_number_of_transfer ?? 0
			}
		: undefined;

	return {
		data: mergedData,
		isLoading: isLoadingJobs || isLoadingApplicants,
		yearsDropdown: jobsBreakdownData?.years_dropdown
	};
};

export default useDashboardJobDetails;
