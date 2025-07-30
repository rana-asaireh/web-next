'use client';

import {use} from 'react';

import {Box, Grid, GridCol, Stack} from '@mantine/core';
import {suggestedCandidatesPrimaryFilterSchema} from '@jobs/_lib/utils/suggested-candidates-primary-filter-schema';
import {useTranslations} from 'next-intl';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import SuggestedCandidateListCards from '@jobs/_lib/components/suggested-candidates/suggested-candidate-list-cards';
import {ISuggestedCandidates} from '@jobs/_lib/models/suggested-candidates';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {KbPrimaryFilterCardWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-primary-filter-card-wrapper';
import {JOBS_ROUTES} from '@jobs/_lib/constants/constants';
import {KbNoResultWrapper} from '@bloovo/web-core/ui';
import {
	updateSearchParamsWithValidLimit,
	convertSearchParamsToQueryString
} from '@bloovo/web-core/utils';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';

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
	const {data, isLoading} = useKbFetch<ISuggestedCandidates>({
		url: JOBS_API_LINKS.SUGGESTED_CANDIDATES_LIST + queryString
	});

	return (
		<Grid>
			<GridCol span={{xs: 5, lg: 3}} pe={0}>
				<Stack p={0}>
					<Box pb="xs">
						<KbBack
							title={t('suggested_candidates')}
							route={JOBS_ROUTES.APPLICATIONS(jobId || '')}
						/>
					</Box>

					<KbPrimaryFilterCardWrapper
						filterSchema={suggestedCandidatesPrimaryFilterSchema({
							t
						})}
						apiLink={JOBS_API_LINKS.SUGGESTED_CANDIDATES_LIST}
						searchParamsUrl={searchParams}
					/>
				</Stack>
			</GridCol>
			<GridCol span={{xs: 7, lg: 9}} pt={0}>
				<Stack gap={0} h="100%">
					<SuggestedCandidateListCards searchParams={searchParams} />
					{!data?.docs?.length && !isLoading && <KbNoResultWrapper />}
				</Stack>
			</GridCol>
		</Grid>
	);
};

export default SuggestedCandidates;
