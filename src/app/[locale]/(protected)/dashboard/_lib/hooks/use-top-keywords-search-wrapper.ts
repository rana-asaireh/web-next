import {DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {
	IDashboardTopKeywordsSearch,
	IUseTopKeywordsSearchWrapperResponse
} from '@dashboard/_lib/models/dashboard-top-keywords-search.interface';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {useCurrentUserContext} from '@providers/current-user-provider';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

const useTopKeywordsSearchWrapper = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): IUseTopKeywordsSearchWrapperResponse => {
	const page = Number(searchParams?.page);
	const queryParams = {
		category: 'candidate-search',
		limit: '12',
		page: '1',
		...searchParams
	};
	const topKeywordsParams = new URLSearchParams(queryParams as Record<string, string>);
	const {data: topKeywordsData, isLoading: isLoadingTopKeywords} = useKbFetch<IDashboardTopKeywordsSearch>({
		url: `${API_LINKS.CANDIDATE_SEARCH}?${topKeywordsParams.toString()}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});
	const pages = Math.ceil((topKeywordsData?.search?.common_keywords?.docs?.length || 0) / 12);
	const {userLightData, userFullData} = useCurrentUserContext();
	const dashboardPage = DASHBOARD_ROUTES.DASHBOARD(userFullData);
	const topKeywordsPage = DASHBOARD_ROUTES.TOP_KEYWORDS_SEARCH(userLightData?.type);

	return {
		topKeywordsData,
		isLoadingTopKeywords,
		pages,
		page,
		dashboardPage,
		topKeywordsPage,
		topKeywordsParams
	};
};

export default useTopKeywordsSearchWrapper;
