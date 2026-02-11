import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useSearchParams} from 'next/navigation';
import {IUseCandidateListFetch, JobSeekers} from '@career/_lib/models/candidate-search-list.interface';
import {CANDIDATE_SEARCH_API_LINKS} from '@search/_lib/constants/apis';

const useCandidateSearchFetch = ({
	additionalParams
}: {
	additionalParams?: Record<string, string | number | boolean | undefined>;
}): IUseCandidateListFetch => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams.toString());

	if (additionalParams) {
		Object.entries(additionalParams).forEach(([key, value]) => {
			if (value !== undefined && value !== null) {
				params.set(key, String(value));
			}
		});
	}
	const restQueryString = params.toString() ? `${params.toString()}` : '';

	const {
		data: candidateListData,
		isLoading: isCandidateListLoading,
		error: errorCandidateList
	} = useKbFetch<JobSeekers>({
		url: `${CANDIDATE_SEARCH_API_LINKS.CANDIDATE_SEARCH_LIST}?${restQueryString}`
	});

	return {
		candidateListData,
		isCandidateListLoading,
		errorCandidateList
	};
};

export default useCandidateSearchFetch;
