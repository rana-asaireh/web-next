'use client';

import React, {ReactNode} from 'react';
import {Group} from '@mantine/core';
import UserInfo from '@users/_lib/components/employer/user-info/user-info';
import UserPicture from '@users/_lib/components/employer/user-info/user-picture';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IJobApplications} from '@jobs/_lib/models/job-applications';
import {IJobseeker, IUserInfo} from '@users/_lib/models/user.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

const JobsUserInfoCardWrapper = ({
	index,
	queryString
}: {
	index: number;
	queryString?: string;
}): ReactNode => {
	const {data, isLoading} = useKbFetch<IJobApplications>({
		url: JOBS_API_LINKS.JOB_APPLICATIONS_LIST + queryString
	});
	const {jobseeker} = data?.docs?.[index] || {};

	const jobseekerData = {
		fullName: (jobseeker as IJobseeker)?.fullName,
		sequentialId: (jobseeker as IJobseeker)?.sequentialId,
		functionalArea: (jobseeker as IJobseeker)?.functionalArea,
		sectorExperience: (jobseeker as IJobseeker)?.sectorExperience,
		currentCountryOfResidence: (jobseeker as IJobseeker)
			?.currentCountryOfResidence,
		currentCityOfResidence: (jobseeker as IJobseeker)
			?.currentCityOfResidence
	} as IUserInfo;

	const userPictureData = {
		profilePicture: (jobseeker as IJobseeker)?.profilePicture,
		gender: (jobseeker as IJobseeker)?.gender?.name,
		isLoadingData: isLoading,
		isThumbnail: true
	};

	return (
		<Group my="md" align="flex-start">
			<UserPicture userPictureData={userPictureData} />
			<UserInfo {...jobseekerData} />
		</Group>
	);
};

export default JobsUserInfoCardWrapper;
