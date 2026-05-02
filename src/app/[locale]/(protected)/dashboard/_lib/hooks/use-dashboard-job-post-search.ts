import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardJobPostSearch,
	IUseDashboardJobPostSearch
} from '@dashboard/_lib/models/dashboard-job-post-search.interface';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';

export const useDashboardJobPostSearch = (): IUseDashboardJobPostSearch => {
	const searchParams = useSearchParams();
	const queryString = convertSearchParamsToQueryString({
		searchParams: Object.fromEntries(searchParams?.entries() || [])
	});

	const {data: jobPostSearchData, isLoading} = useKbFetch<IDashboardJobPostSearch>({
		url: `${API_LINKS.JOB_POST_SEARCH}${queryString.replace('?', '&')}`,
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
