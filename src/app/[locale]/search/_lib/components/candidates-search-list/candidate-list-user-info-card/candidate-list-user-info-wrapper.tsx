'use client';

import React from 'react';
import {Group} from '@mantine/core';
import UserInfo from '@users/_lib/components/user-info/user-info';
import UserPicture from '@users/_lib/components/user-info/user-picture';
import {CANDIDATE_SEARCH_API_LINKS} from '@search/_lib/constants/apis';
import {ICandidateSearchList} from '@search/_lib/components/candidates-search-list/models/candidate-search-list-doc';
import {IBaseCandidateInfo} from '@users/_lib/models/user.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useTranslations} from 'next-intl';

const CandidateListUserInfoWrapper = ({index, queryString}: {index: number; queryString?: string}): React.ReactNode => {
	const t = useTranslations('jobs');
	const {data} = useKbFetch<ICandidateSearchList>({
		url: `${CANDIDATE_SEARCH_API_LINKS.CANDIDATE_SEARCH_LIST}${queryString}`,
		shouldHitApi: !!queryString
	});

	const {
		fullName,
		sequentialId,
		functionalArea,
		sectorExperience,
		currentCountryOfResidence,
		currentCityOfResidence,
		profilePicture
	} = data?.docs?.[index] || {};

	const info = {
		fullName,
		sequentialId,
		functionalArea,
		sectorExperience,
		currentCountryOfResidence,
		currentCityOfResidence
	} as IBaseCandidateInfo;

	return (
		<Group my="md" align="flex-start">
			<UserPicture profilePicture={profilePicture} />
			<UserInfo candidate={info} t={t} />
		</Group>
	);
};

export default CandidateListUserInfoWrapper;
