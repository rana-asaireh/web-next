import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useSearchParams} from 'next/navigation';
import {IGraduateCandidates, IUseGraduateSearchList} from '@graduates/_lib/models/graduate-search-list.interface';
import {GRADUATE_SEARCH_API_LINKS} from '@graduates/_lib/constants/apis';
import {appendAdditionalParamsIntoUrlQuery, appendQueryParam} from '@bloovo/web-core/utils';

const useGraduateSearchList = (): IUseGraduateSearchList => {
	const searchParams = useSearchParams();

	const restQueryString = appendAdditionalParamsIntoUrlQuery({
		additionalParams:
			appendQueryParam({
				value: 'CourseApplication',
				key: 'type',
				includeAmpersandPrefix: Boolean(searchParams.toString())
			}) +
			appendQueryParam({
				value: 'true',
				key: 'is_graduate',
				includeAmpersandPrefix: true
			}),
		searchParams
	});

	const {
		data: graduateSearchListData,
		isLoading: isGraduateSearchListLoading,
		error: errorGraduateSearchList
	} = useKbFetch<IGraduateCandidates>({
		url: `${GRADUATE_SEARCH_API_LINKS.GRADUATE_SEARCH_LIST}?${restQueryString}`
	});

	const {data: unlinkedData} = useKbFetch<IGraduateCandidates>({
		url: `${GRADUATE_SEARCH_API_LINKS.GRADUATE_SEARCH_LIST}?${restQueryString}&company_association=false`
	});

	return {
		graduateSearchListData,
		errorGraduateSearchList,
		isGraduateSearchListLoading,
		totalEligibleDocs: unlinkedData?.totalDocs ?? 0
	};
};

export default useGraduateSearchList;
