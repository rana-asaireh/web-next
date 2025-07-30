'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {ISuggestedCandidates} from '@jobs/_lib/models/suggested-candidates';
import {suggestedCandidatesMiniInfoCards} from '@jobs/_lib/utils/suggested-candidates-card';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {KbListPrimaryMiniInfoCardsWrapper} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import Link from 'next/link';

const SuggestedCandidatesMiniInfoCard = ({
	index,
	queryString
}: {
	index: number;
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const {data} = useKbFetch<ISuggestedCandidates>({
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
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return (
		<SimpleGrid cols={{base: 1, sm: 2, xl: 4}} spacing="sm">
			<KbListPrimaryMiniInfoCardsWrapper
				t={t}
				miniInfoCards={suggestedCandidatesMiniCardsSchema}
				hasPermission={hasPermission}
				isAllowedUserTypeToPerformAction={
					isAllowedUserTypeToPerformAction
				}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
				component={Link}
			/>
		</SimpleGrid>
	);
};

export default SuggestedCandidatesMiniInfoCard;
