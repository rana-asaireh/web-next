'use client';

import {useApplicantData} from '@users/_lib/hooks/use-applicant-data';
import MiniCvCard from '../mini-cv-card';
import {useParams} from 'next/navigation';

const MiniCvProfileCardWrapper = (): React.ReactNode => {
	const params = useParams();
	const jobseekerId = params?.['jobseekerId'] as string;

	const {
		profilePictureData,
		profileImageOverlayData,
		applicantContactInformation,
		applicantOtherInformation,
		applicantSkills,
		applicantLanguages,
		applicantCv,
		applicantProfileVideo
	} = useApplicantData({
		applicantId: jobseekerId
	});

	return (
		<MiniCvCard
			applicantData={{
				profilePictureData,
				profileImageOverlayData,
				applicantContactInformation,
				applicantOtherInformation,
				applicantSkills,
				applicantLanguages,
				applicantCv,
				applicantProfileVideo
			}}
		/>
	);
};

export default MiniCvProfileCardWrapper;
