'use client';

import {use} from 'react';
import {Box, Grid, GridCol, Stack} from '@mantine/core';
import JbBack from '@/core/ui/components/jb-back/jb-back';
import {useTranslations} from 'next-intl';
import {getCandidateListFilterSchema} from '@search/_lib/components/utils/candidate-list-filter-schema';
import {CANDIDATE_SEARCH_API_LINKS} from '@search/_lib/constants/apis';
import CandidateSearchListCards from '@search/_lib/components/candidates-search-list/candidate-search-list-cards';
import {
	convertSearchParamsToQueryString,
	updateSearchParamsWithValidLimit
} from '@/core/utils/general';
import {ICandidateSearchList} from '@search/_lib/components/candidates-search-list/models/candidate-search-list-doc';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import JbNoResultWrapper from '@/core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import PrimaryFilterCardWrapper from '@/core/ui/components/jb-primary-filter/primary-filter-card-wrapper';
import {CANDIDATE_ROUTES} from '@search/_lib/constants/constants';

const CandidateSearchList = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const t = useTranslations('search');
	const candidateListFilterSchema = getCandidateListFilterSchema({t});
	const searchParams = updateSearchParamsWithValidLimit({
		searchParams: use(props.searchParams)
	});
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading} = useJbFetch<ICandidateSearchList>({
		url: `${CANDIDATE_SEARCH_API_LINKS.CANDIDATE_SEARCH_LIST}${queryString}`,
		shouldHitApi: !!queryString
	});

	return (
		<Grid>
			{/* <GridCol mb="sm">
				<JbCreditsBar
					title={t('available_credits_title')}
					description={t(
						'available_credits_for_candidate_search_feature'
					)}
				/>
			</GridCol> */}
			<GridCol span={{xs: 5, lg: 3}} pe={0}>
				<Stack p={0}>
					<Box pb="xs">
						<JbBack
							title={t('all_candidates')}
							route={CANDIDATE_ROUTES.CANDIDATE_SEARCH}
						/>
					</Box>
					<PrimaryFilterCardWrapper
						filterSchema={candidateListFilterSchema}
						searchParams={searchParams}
						apiLink={
							CANDIDATE_SEARCH_API_LINKS.CANDIDATE_SEARCH_LIST
						}
					/>
				</Stack>
			</GridCol>
			<GridCol span={{xs: 7, lg: 9}} pt={0}>
				<Stack gap={0} h="100%">
					<CandidateSearchListCards searchParams={searchParams} />
					{!data?.docs?.length && !isLoading && (
						<JbNoResultWrapper label={t('no_result_found')} />
					)}
				</Stack>
			</GridCol>
		</Grid>
	);
};

export default CandidateSearchList;
