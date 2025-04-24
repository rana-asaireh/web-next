'use client';

import {use} from 'react';

import {Box, Grid, GridCol, Stack} from '@mantine/core';
import {suggestedCandidatesPrimaryFilterSchema} from '@jobs/_lib/utils/suggested-candidates-primary-filter-schema';
import JbBack from '@/core/ui/components/jb-back/jb-back';
import {useTranslations} from 'next-intl';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import SuggestedCandidateListCards from '@jobs/_lib/components/suggested-candidates/suggested-candidate-list-cards';
import {
	convertSearchParamsToQueryString,
	updateSearchParamsWithValidLimit
} from '@/core/utils/general';
import {ISuggestedCandidates} from '@jobs/_lib/models/suggested-candidates';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import JbNoResultWrapper from '@/core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import PrimaryFilterCardWrapper from '@/core/ui/components/jb-primary-filter/primary-filter-card-wrapper';
import {JOBS_ROUTES} from '@jobs/_lib/constants/constants';

const SuggestedCandidates = (props: {
	params: Promise<{jobId: string}>;
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	let searchParams = updateSearchParamsWithValidLimit({
		searchParams: use(props.searchParams)
	});
	const params = use(props.params);
	const jobId = params['jobId'];
	searchParams = {...searchParams, jobPost: jobId};
	const t = useTranslations('jobs');
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading} = useJbFetch<ISuggestedCandidates>({
		url: JOBS_API_LINKS.SUGGESTED_CANDIDATES_LIST + queryString
	});

	return (
		<Grid>
			<GridCol span={{xs: 5, lg: 3}} pe={0}>
				<Stack p={0}>
					<Box pb="xs">
						<JbBack
							title={t('suggested_candidates')}
							route={JOBS_ROUTES.APPLICATIONS(jobId || '')}
						/>
					</Box>

					<PrimaryFilterCardWrapper
						filterSchema={suggestedCandidatesPrimaryFilterSchema({
							t
						})}
						apiLink={JOBS_API_LINKS.SUGGESTED_CANDIDATES_LIST}
						searchParams={searchParams}
					/>
				</Stack>
			</GridCol>
			<GridCol span={{xs: 7, lg: 9}} pt={0}>
				<Stack gap={0} h="100%">
					<SuggestedCandidateListCards searchParams={searchParams} />
					{!data?.docs?.length && !isLoading && <JbNoResultWrapper />}
				</Stack>
			</GridCol>
		</Grid>
	);
};

export default SuggestedCandidates;
