'use client';

import React from 'react';
import {Group} from '@mantine/core';
import UserInfo from '@users/_lib/components/employer/user-info/user-info';
import UserPicture from '@users/_lib/components/employer/user-info/user-picture';
import {CANDIDATE_SEARCH_API_LINKS} from '@search/_lib/constants/apis';
import {ICandidateSearchList} from '@search/_lib/components/candidates-search-list/models/candidate-search-list-doc';
import {IUserInfo} from '@users/_lib/models/user.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

const CandidateListUserInfoWrapper = ({
	index,
	queryString
}: {
	index: number;
	queryString?: string;
}): React.ReactNode => {
	const {data, isLoading} = useKbFetch<ICandidateSearchList>({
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
		profilePicture,
		gender
	} = data?.docs?.[index] || {};

	const info = {
		fullName,
		sequentialId,
		functionalArea,
		sectorExperience,
		currentCountryOfResidence,
		currentCityOfResidence
	} as IUserInfo;

	const profilePictureData = {
		profilePicture: profilePicture,
		gender: gender?.name,
		isLoadingData: isLoading,
		isThumbnail: true
	};

	return (
		<Group my="md" align="flex-start">
			<UserPicture userPictureData={profilePictureData} />
			<UserInfo {...info} />
		</Group>
	);
};

export default CandidateListUserInfoWrapper;
