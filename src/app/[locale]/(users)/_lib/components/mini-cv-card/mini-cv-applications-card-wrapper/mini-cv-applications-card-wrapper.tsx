'use client';

import {useApplicantData} from '@users/_lib/hooks/use-applicant-data';
import MiniCvCard from '../mini-cv-card';
import {useParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IJobApplication} from '@jobs/_lib/models/job-applications';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';

const MiniCvApplicationsCardWrapper = (): React.ReactNode => {
	const params = useParams();
	const applicationId = params?.['application-id'] as string;
	const {data} = useKbFetch<IJobApplication>({
		url: `${JOBS_API_LINKS.GET_JOB_APPLICATION_BY_ID}`.replace(
			'{id}',
			applicationId
		),
		shouldHitApi: !!applicationId
	});

	const jobseeker = data?.jobseeker;
	const {
		profilePictureData,
		profileImageOverlayData,
		applicantContactInformation,
		applicantOtherInformation,
		applicantSkills,
		applicantProfileVideo,
		applicantCv,
		applicantLanguages
	} = useApplicantData({
		applicantId: jobseeker?._id as string,
		jobseeker
	});

	return (
		<MiniCvCard
			applicantData={{
				profilePictureData,
				profileImageOverlayData,
				applicantContactInformation,
				applicantOtherInformation,
				applicantSkills,
				applicantProfileVideo,
				applicantCv,
				applicantLanguages
			}}
			// TODO:: Hide for now until AI implementation
			// hidePersonalityAssessment={false}
		/>
	);
};

export default MiniCvApplicationsCardWrapper;
