'use client';

import React from 'react';
import JbListPrimaryMiniInfoCardsWrapper from '@/core/ui/components/jb-list-primary-mini-info-cards-wrapper/jb-list-primary-mini-info-cards-wrapper';
import {SimpleGrid} from '@mantine/core';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {ISuggestedCandidates} from '@jobs/_lib/models/suggested-candidates';
import {suggestedCandidatesMiniInfoCards} from '@jobs/_lib/utils/suggested-candidates-card';
import {useTranslations} from 'next-intl';
import useJbFetch from '@/core/hooks/use-jb-fetch';

const SuggestedCandidatesMiniInfoCard = ({
	index,
	queryString
}: {
	index: number;
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const {data} = useJbFetch<ISuggestedCandidates>({
		url: JOBS_API_LINKS.SUGGESTED_CANDIDATES_LIST + queryString
	});
	const {jobseeker} = data?.docs?.[index] || {};
	const suggestedCandidatesMiniCardsSchema = suggestedCandidatesMiniInfoCards(
		{
			t,
			nationality:
				jobseeker?.nationality?.translations ||
				jobseeker?.nationality?.name,
			yearsOfExperience: jobseeker?.yearsOfExperience,
			highestEducation:
				jobseeker?.highestEducation?.translations ||
				jobseeker?.highestEducation?.name,
			expectedMonthSalary: jobseeker?.expectedMonthSalary
		}
	);

	return (
		<SimpleGrid cols={{base: 1, sm: 2, xl: 4}} spacing="sm">
			<JbListPrimaryMiniInfoCardsWrapper
				t={t}
				miniInfoCards={suggestedCandidatesMiniCardsSchema}
			/>
		</SimpleGrid>
	);
};

export default SuggestedCandidatesMiniInfoCard;
