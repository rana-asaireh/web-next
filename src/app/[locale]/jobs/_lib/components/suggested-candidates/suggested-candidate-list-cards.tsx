'use client';

import {Grid, GridCol} from '@mantine/core';
import React from 'react';
import SuggestedCandidateListFormWrapper from '@jobs/_lib/components/suggested-candidates/suggested-candidate-list-form-wrapper';
import SuggestedCandidatesList from '@jobs/_lib/components/suggested-candidates/suggested-candidates-list';
import {convertSearchParamsToQueryString} from '@core/utils/general';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {ISuggestedCandidates} from '@jobs/_lib/models/suggested-candidates';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import SuggestedCandidatesLoading from '@jobs/[jobId]/suggested-candidates/loading';
import JbSelectAllAndCurrentPageButtonWrapper from '@/core/ui/components/jb-select-all-and-current-page-button-wrapper/jb-select-all-and-current-page-button-wrapper';
import {getSuggestedCandidateListActionSchema} from '@jobs/_lib/utils/suggested-candidate-list-action-schema';
import SearchTopBar from '@search/_lib/components/search-top-bar/search-top-bar';

const SuggestedCandidateListCards = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): React.ReactNode => {
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading} = useJbFetch<ISuggestedCandidates>({
		url: JOBS_API_LINKS.SUGGESTED_CANDIDATES_LIST + queryString
	});
	const candidatesIds = data?.docs?.map(({jobseeker: {_id}}) => _id);
	const suggestedCandidateListActionSchema =
		getSuggestedCandidateListActionSchema({
			jobPost: (searchParams?.jobPost as string) || ''
		});

	return (
		<SuggestedCandidateListFormWrapper>
			<Grid align="center">
				<GridCol span={{xxl: 4}} order={{base: 1, xxl: 2}}>
					<SearchTopBar />
				</GridCol>
				<GridCol span={{xxl: 8}} order={{base: 2, xxl: 1}} mb="sm">
					<JbSelectAllAndCurrentPageButtonWrapper
						actionsCard={suggestedCandidateListActionSchema}
						page={data?.page}
						pages={data?.pages}
						listIds={candidatesIds as string[]}
					/>
				</GridCol>
			</Grid>
			{data?.docs?.length ? (
				<SuggestedCandidatesList searchParams={searchParams} />
			) : (
				isLoading && <SuggestedCandidatesLoading />
			)}
		</SuggestedCandidateListFormWrapper>
	);
};

export default SuggestedCandidateListCards;
