import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardJobPostSearch,
	IUseDashboardJobPostSearch
} from '@dashboard/_lib/models/dashboard-job-post-search.interface';

export const useDashboardJobPostSearch = (): IUseDashboardJobPostSearch => {
	const searchParams = useSearchParams();
	const queryString = new URLSearchParams(Array.from(searchParams?.entries() || [])).toString();

	const {data: jobPostSearchData, isLoading} = useKbFetch<IDashboardJobPostSearch>({
		url: `${API_LINKS.JOB_POST_SEARCH}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	return {
		jobPostSearchData,
		isLoading
	};
};

export default useDashboardJobPostSearch;
