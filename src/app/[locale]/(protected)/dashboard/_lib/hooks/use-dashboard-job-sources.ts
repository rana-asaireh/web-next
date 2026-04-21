import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {IDashboardJobSources, IUseDashboardJobSources} from '@dashboard/_lib/models/dashboard-job-sources.interface';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {formatDashboardDateParams} from '@dashboard/_lib/utils/dashboard';

export const useDashboardJobSources = (): IUseDashboardJobSources => {
	const searchParams = useSearchParams();
	const queryString = convertSearchParamsToQueryString({
		searchParams: Object.fromEntries(
			formatDashboardDateParams(new URLSearchParams(Array.from(searchParams?.entries() || []))).entries()
		)
	});

	const {data: jobSourcesData, isLoading} = useKbFetch<IDashboardJobSources>({
		url: `${API_LINKS.JOB_SOURCES}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	return {
		jobSourcesData,
		isLoading
	};
};

export default useDashboardJobSources;
