import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {IDashboardJobSources, IUseDashboardJobSources} from '@dashboard/_lib/models/dashboard-job-sources.interface';

export const useDashboardJobSources = (): IUseDashboardJobSources => {
	const searchParams = useSearchParams();
	const queryString = new URLSearchParams(Array.from(searchParams?.entries() || [])).toString();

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
