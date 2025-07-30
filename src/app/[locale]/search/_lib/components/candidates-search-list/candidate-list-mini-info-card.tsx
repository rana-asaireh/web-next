'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {candidateMiniInfoCards} from '@search/_lib/components/utils/candidate-list-card';
import {CANDIDATE_SEARCH_API_LINKS} from '@search/_lib/constants/apis';
import {ICandidateSearchList} from '@search/_lib/components/candidates-search-list/models/candidate-search-list-doc';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {KbListPrimaryMiniInfoCardsWrapper} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import Link from 'next/link';

const CandidateListMiniInfoCard = ({
	index,
	queryString
}: {
	index: number;
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('search');
	const {data} = useKbFetch<ICandidateSearchList>({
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
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return (
		<SimpleGrid cols={{base: 2, xl: 4}} spacing="sm">
			<KbListPrimaryMiniInfoCardsWrapper
				miniInfoCards={candidateMiniInfoCard}
				t={t}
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

export default CandidateListMiniInfoCard;
