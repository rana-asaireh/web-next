import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useSearchParams} from 'next/navigation';
import {IUseCandidateListFetch, JobSeekers} from '@career/_lib/models/candidate-search-list.interface';
import {CANDIDATE_SEARCH_API_LINKS} from '@search/_lib/constants/apis';
import {appendAdditionalParamsIntoUrlQuery, appendQueryParam} from '@bloovo/web-core/utils';
import {useEffect} from 'react';

const useCandidateSearchFetch = ({
	additionalParams
}: {
	additionalParams?: {
		paramKey: string;
		paramValue: string;
	};
}): IUseCandidateListFetch => {
	const searchParams = useSearchParams();
	let queryString = '';
	const restQueryString = additionalParams?.paramKey
		? appendAdditionalParamsIntoUrlQuery({
				additionalParams: appendQueryParam({
					value: additionalParams.paramValue,
					key: additionalParams.paramKey,
					includeAmpersandPrefix: Boolean(searchParams.toString())
				}),
				searchParams
			})
		: '';

	const buildDynamicQueryString = () => {
		const {paramKey, paramValue} = additionalParams || {};
		if (paramKey) {
			const params = new URLSearchParams(searchParams);
			params.delete(paramKey);
			queryString = !!params.toString() ? `&${paramKey}=${paramValue}` : `?${paramKey}=${paramValue}`;
		}
	};

	useEffect(() => {
		buildDynamicQueryString();
	}, [searchParams]);

	const {
		data: candidateListData,
		isLoading: isCandidateListLoading,
		error: errorCandidateList
	} = useKbFetch<JobSeekers>({
		url: `${CANDIDATE_SEARCH_API_LINKS.CANDIDATE_SEARCH_LIST}?${restQueryString}`
	});

	const canShowDeleteButton = Boolean(
		!isCandidateListLoading && candidateListData && candidateListData.docs?.length === 0
	);

	return {
		queryString,
		canShowDeleteButton,
		candidateListData,
		isCandidateListLoading,
		errorCandidateList
	};
};

export default useCandidateSearchFetch;
