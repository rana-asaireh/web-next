'use client';

import CandidateListCard from '@search/_lib/components/candidates-search-list/candidate-list-card';
import SearchTopBar from '@search/_lib/components/search-top-bar/search-top-bar';
import {Grid, GridCol} from '@mantine/core';
import React from 'react';
import CandidatesSearchListFormWrapper from '@search/_lib/components/candidates-search-list-form-wrapper/candidates-search-list-form-wrapper';
import {convertSearchParamsToQueryString} from '@core/utils/general';
import {CANDIDATE_SEARCH_API_LINKS} from '@search/_lib/constants/apis';
import {ICandidateSearchList} from '@search/_lib/components/candidates-search-list/models/candidate-search-list-doc';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import CandidateSearchListLoading from '@search/candidate-search-list/loading';
import JbSelectAllAndCurrentPageButtonWrapper from '@core/ui/components/jb-select-all-and-current-page-button-wrapper/jb-select-all-and-current-page-button-wrapper';
import {getCandidateSearchListActionSchema} from '@search/_lib/components/utils/candidate-search-list-action-schema';
import {CANDIDATE_ROUTES} from '@search/_lib/constants/constants';
import {getCandidateSearchPrimaryInputSchema} from '@core/utils/top-search-primary-input-schema';
import {useTranslations} from 'next-intl';

const CandidateSearchListCards = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): React.ReactNode => {
	const t = useTranslations('candidate');
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading} = useJbFetch<ICandidateSearchList>({
		url: `${CANDIDATE_SEARCH_API_LINKS.CANDIDATE_SEARCH_LIST}${queryString}`,
		shouldHitApi: !!queryString
	});
	const candidatesIds = data?.docs?.map(({_id}) => _id) as string[];
	const candidateSearchListActionSchema =
		getCandidateSearchListActionSchema();

	return (
		<CandidatesSearchListFormWrapper>
			<Grid align="center">
				<GridCol span={{xxl: 4}} order={{base: 1, xxl: 2}}>
					<SearchTopBar
						resetConfig={{
							canReset: false,
							redirectionPath: CANDIDATE_ROUTES.CANDIDATE_SEARCH
						}}
						schema={getCandidateSearchPrimaryInputSchema({t})}
					/>
				</GridCol>
				<GridCol span={{xxl: 8}} order={{base: 2, xxl: 1}} mb="sm">
					<JbSelectAllAndCurrentPageButtonWrapper
						actionsCard={candidateSearchListActionSchema}
						pages={data?.pages}
						listIds={candidatesIds}
						page={data?.page}
					/>
				</GridCol>
			</Grid>
			{data?.docs?.length ? (
				<CandidateListCard searchParams={searchParams} />
			) : (
				isLoading && <CandidateSearchListLoading />
			)}
		</CandidatesSearchListFormWrapper>
	);
};

export default CandidateSearchListCards;
