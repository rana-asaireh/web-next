import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {appendAdditionalParamsIntoUrlQuery, appendQueryParam} from '@bloovo/web-core/utils';
import {CANDIDATE_SEARCH_API_LINKS} from '@search/_lib/constants/apis';
import {ICandidatesSearchResult, IUseCandidateSearchList} from '@search/_lib/models/candidates-search-list.interface';
import {useEffect} from 'react';

const useCandidatesSearchList = (): IUseCandidateSearchList => {
	const searchParams = useSearchParams();
	const router = useRouter();
	const pathname = usePathname();
	const hasStatus = searchParams.has('status');
	const statusQueryParam = !hasStatus
		? appendQueryParam({
				value: 'active_complete',
				key: 'status',
				includeAmpersandPrefix: Boolean(searchParams.toString())
			})
		: '';

	useEffect(() => {
		if (hasStatus) {
			return;
		}

		const paramsWithDefaultStatus = new URLSearchParams(searchParams.toString());
		paramsWithDefaultStatus.set('status', 'active_complete');
		router.replace(`${pathname}?${paramsWithDefaultStatus.toString()}`);
	}, [hasStatus, pathname, router, searchParams]);

	const restQueryString = appendAdditionalParamsIntoUrlQuery({
		additionalParams: `${statusQueryParam}${appendQueryParam({
			value: 'true',
			key: 'page_load',
			includeAmpersandPrefix: Boolean(searchParams.toString()) || Boolean(statusQueryParam)
		})}`,
		searchParams
	});

	const {
		data: candidatesSearchListData,
		isLoading: isCandidatesSearchListLoading,
		error: errorCandidatesSearchList
	} = useKbFetch<ICandidatesSearchResult>({
		url: `${CANDIDATE_SEARCH_API_LINKS.CANDIDATE_SEARCH_LIST}?${restQueryString}`
	});

	return {
		candidatesSearchListData,
		errorCandidatesSearchList,
		isCandidatesSearchListLoading
	};
};

export default useCandidatesSearchList;
