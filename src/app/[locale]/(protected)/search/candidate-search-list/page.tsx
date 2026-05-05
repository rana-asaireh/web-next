'use client';

import {use} from 'react';
import {Box, Grid, GridCol, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {getCandidateListFilterSchema} from '@search/_lib/components/utils/candidate-list-filter-schema';
import {CANDIDATE_SEARCH_API_LINKS} from '@search/_lib/constants/apis';
import CandidateSearchListCards from '@search/_lib/components/candidates-search-list/candidate-search-list-cards';
import {ICandidateSearchList} from '@search/_lib/components/candidates-search-list/models/candidate-search-list-doc';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {KbPrimaryFilterCardWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-primary-filter-card-wrapper';
import {CANDIDATE_ROUTES} from '@search/_lib/constants/routes.constants';
import {KbNoResultWrapper} from '@bloovo/web-core/ui';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';
import {updateSearchParamsWithValidLimit, convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

const CandidateSearchList = (props: {searchParams: Promise<Record<string, string | string[]>>}): React.ReactNode => {
	const t = useTranslations('search');
	const {settings} = useWebsiteSettings();
	const candidateListFilterSchema = getCandidateListFilterSchema({t, settings: settings!});
	const searchParams = updateSearchParamsWithValidLimit({
		searchParams: use(props.searchParams)
	});
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading} = useKbFetch<ICandidateSearchList>({
		url: `${CANDIDATE_SEARCH_API_LINKS.CANDIDATE_SEARCH_LIST}${queryString}`,
		shouldHitApi: !!queryString
	});

	return (
		<Grid>
			<GridCol span={{xs: 5, lg: 3}} pe={0}>
				<Stack p={0}>
					<Box pb="xs">
						<KbBack route={CANDIDATE_ROUTES.CANDIDATE_SEARCH} />
					</Box>
					<KbPrimaryFilterCardWrapper
						filterSchema={candidateListFilterSchema}
						searchParamsUrl={searchParams}
						apiLink={CANDIDATE_SEARCH_API_LINKS.CANDIDATE_SEARCH_LIST}
					/>
				</Stack>
			</GridCol>
			<GridCol span={{xs: 7, lg: 9}} pt={0}>
				<Stack gap={0} h="100%">
					<CandidateSearchListCards searchParams={searchParams} />
					{!data?.docs?.length && !isLoading && <KbNoResultWrapper label={t('no_result_found')} />}
				</Stack>
			</GridCol>
		</Grid>
	);
};

export default CandidateSearchList;
