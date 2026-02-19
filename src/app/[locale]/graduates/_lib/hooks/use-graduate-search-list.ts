import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useSearchParams} from 'next/navigation';
import {IGraduateCandidates, IUseGraduateSearchList} from '@graduates/_lib/models/graduate-search-list.interface';
import {GRADUATE_SEARCH_API_LINKS} from '@graduates/_lib/constants/apis';

const useGraduateSearchList = (): IUseGraduateSearchList => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams.toString());
	const {
		data: graduateSearchListData,
		isLoading: isGraduateSearchListLoading,
		error: errorGraduateSearchList
	} = useKbFetch<IGraduateCandidates>({
		url: `${GRADUATE_SEARCH_API_LINKS.GRADUATE_SEARCH_LIST}?${params.toString()}`
	});

	return {
		graduateSearchListData,
		errorGraduateSearchList,
		isGraduateSearchListLoading
	};
};

export default useGraduateSearchList;
