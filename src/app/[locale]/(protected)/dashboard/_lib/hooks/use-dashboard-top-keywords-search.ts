import {useSearchParams} from 'next/navigation';
import {useCurrentUserContext} from '@providers/current-user-provider';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardTopKeywordsSearch,
	IUseDashboardTopKeywordsSearch
} from '@dashboard/_lib/models/dashboard-top-keywords-search.interface';
import {DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {excludeKeysFormSearchParams} from '@bloovo/web-core/utils';
import {TOP_KEYWORDS_EXCLUDED_SEARCH_PARAMS} from '@dashboard/_lib/constants/constants';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

const useDashboardTopKeywordsSearch = (): IUseDashboardTopKeywordsSearch => {
	const searchParams = useSearchParams();
	const {userLightData} = useCurrentUserContext();

	const searchParamsExcluded = excludeKeysFormSearchParams({
		searchParams,
		excludedKeys: TOP_KEYWORDS_EXCLUDED_SEARCH_PARAMS
	});

	const queryString = new URLSearchParams({
		...searchParamsExcluded,
		category: 'candidate-search'
	}).toString();

	const {data: topKeywordsData, isLoading} = useKbFetch<IDashboardTopKeywordsSearch>({
		url: `${API_LINKS.CANDIDATE_SEARCH}?${queryString}`,
		swrOptions: {revalidateOnMount: true}
	});

	const topKeywordsSearchBucketsLength = topKeywordsData?.search?.common_keywords?.docs?.length;
	const canShowMoreButton = Number(topKeywordsSearchBucketsLength) > 2;
	const topKeywordsSearchPage = getRouteWithLocale({
		route: DASHBOARD_ROUTES.TOP_KEYWORDS_SEARCH(userLightData?.type)
	});

	return {
		topKeywordsData,
		isLoading,
		canShowMoreButton,
		topKeywordsSearchPage
	};
};

export default useDashboardTopKeywordsSearch;
