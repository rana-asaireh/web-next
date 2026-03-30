'use client';

import React, {ReactNode} from 'react';
import {Group} from '@mantine/core';
import UserInfo from '@users/_lib/components/user-info/user-info';
import UserPicture from '@users/_lib/components/user-info/user-picture';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IBaseCandidateInfo} from '@users/_lib/models/user.interface';
import {ISuggestedCandidates} from '@jobs/_lib/models/suggested-candidates';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useTranslations} from 'next-intl';

const SuggestedCandidateInfoCardWrapper = ({index, queryString}: {index: number; queryString?: string}): ReactNode => {
	const t = useTranslations('jobs');
	const {data} = useKbFetch<ISuggestedCandidates>({
		url: JOBS_API_LINKS.SUGGESTED_CANDIDATES_LIST + queryString
	});
	const {jobseeker} = data?.docs?.[index] || {};

	const jobseekerData = {
		fullName: jobseeker?.fullName,
		sequentialId: jobseeker?.sequentialId,
		functionalArea: jobseeker?.functionalArea,
		sectorExperience: jobseeker?.sectorExperience,
		currentCountryOfResidence: jobseeker?.currentCountryOfResidence,
		currentCityOfResidence: jobseeker?.currentCityOfResidence
	} as IBaseCandidateInfo;

	return (
		<Group my="md" align="flex-start">
			<UserPicture profilePicture={jobseeker?.profilePicture} />
			<UserInfo candidate={jobseekerData} t={t} />
		</Group>
	);
};

export default SuggestedCandidateInfoCardWrapper;
