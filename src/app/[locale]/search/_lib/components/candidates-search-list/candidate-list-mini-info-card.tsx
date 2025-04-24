'use client';

import React from 'react';
import JbListPrimaryMiniInfoCardsWrapper from '@/core/ui/components/jb-list-primary-mini-info-cards-wrapper/jb-list-primary-mini-info-cards-wrapper';
import {SimpleGrid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {candidateMiniInfoCards} from '@search/_lib/components/utils/candidate-list-card';
import {CANDIDATE_SEARCH_API_LINKS} from '@search/_lib/constants/apis';
import {ICandidateSearchList} from '@search/_lib/components/candidates-search-list/models/candidate-search-list-doc';
import useJbFetch from '@/core/hooks/use-jb-fetch';

const CandidateListMiniInfoCard = ({
	index,
	queryString
}: {
	index: number;
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('search');
	const {data} = useJbFetch<ICandidateSearchList>({
		url: `${CANDIDATE_SEARCH_API_LINKS.CANDIDATE_SEARCH_LIST}${queryString}`,
		shouldHitApi: !!queryString
	});
	const {
		expectedMonthSalary,
		yearsOfExperience,
		nationality,
		highestEducation
	} = data?.docs?.[index] || {};
	const candidateMiniInfoCard = candidateMiniInfoCards({
		t,
		expectedMonthSalary,
		yearsOfExperience,
		nationality: nationality?.name,
		highestEducation: highestEducation?.name
	});

	return (
		<SimpleGrid cols={{base: 2, xl: 4}} spacing="sm">
			<JbListPrimaryMiniInfoCardsWrapper
				miniInfoCards={candidateMiniInfoCard}
				t={t}
			/>
		</SimpleGrid>
	);
};

export default CandidateListMiniInfoCard;
