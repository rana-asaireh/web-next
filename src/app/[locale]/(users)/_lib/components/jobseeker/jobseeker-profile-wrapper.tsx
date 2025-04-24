'use client';

import React from 'react';
import {Box, Card, Divider, Grid, GridCol, Stack} from '@mantine/core';
import JobseekerSummary from '@users/_lib/components/jobseeker/jobseeker-about/jobseeker-about';
import JobseekerPersonalInformation from '@users/_lib/components/jobseeker/jobseeker-personal-information/jobseeker-personal-information';
import JobseekerProfessionalInformation from '@users/_lib/components/jobseeker/jobseeker-professional-information/jobseeker-professional-information';
import JobseekerWorkExperience from '@users/_lib/components/jobseeker/jobseeker-work-experience/jobseeker-work-experience';
import JobseekerEducation from '@users/_lib/components/jobseeker/jobseeker-education/jobseeker-education';
import {
	formatJobseekerProfile,
	getPersonalInformationSchema,
	getProfessionalInformationSchema
} from '@users/_lib/utils/jobseeker-profile';
import {useLocale, useTranslations} from 'next-intl';
import {IApplicant} from '@jobs/_lib/models/applicant.interface';
import {LanguagesAbbreviations} from '@/core/models/translation.interface';
import MiniCvProfileCardWrapper from '../mini-cv-card/mini-cv-profile-card-wrapper/mini-cv-profile-card-wrapper';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {useParams} from 'next/navigation';
import JobseekerCertificates from '@users/_lib/components/jobseeker/jobseeker-certificates/jobseeker-certificates';
import JobseekerProjects from '@users/_lib/components/jobseeker/jobseeker-projects/jobseeker-projects';
import JobseekerOtherExperiences from '@users/_lib/components/jobseeker/jobseeker-other-experiences/jobseeker-other-experiences';

const JobseekerProfileWrapper = ({
	applicantId
}: {
	applicantId?: string;
}): React.ReactNode => {
	const t = useTranslations('job_seeker');
	const locale = useLocale();
	const params = useParams();
	const jobseekerId = params?.['jobseekerId'] as string;
	const {data: applicantData} = useJbFetch<{data: IApplicant} | undefined>({
		url: `${JOBS_API_LINKS.GET_APPLICANT_BY_ID}?id=${jobseekerId || applicantId}`,
		shouldHitApi: !!(jobseekerId || applicantId)
	});

	const {
		personalInformation,
		professionalInformation,
		workExperience,
		educationInformation,
		projects,
		certificates,
		otherExperiences
	} = formatJobseekerProfile({
		applicant: applicantData?.data as IApplicant,
		locale: locale as LanguagesAbbreviations
	});

	const personalInformationSchema = getPersonalInformationSchema({
		personalInformation,
		t
	});
	const professionalInformationSchema = getProfessionalInformationSchema({
		professionalInformation,
		t
	});

	return (
		<Grid>
			{!applicantId && (
				<GridCol span={{xs: 5, lg: 3.5}} pe={0}>
					<MiniCvProfileCardWrapper />
				</GridCol>
			)}
			<GridCol span="auto">
				<Card px={0}>
					<Stack>
						<Box px="md">
							<JobseekerSummary
								about={applicantData?.data?.about}
							/>
						</Box>
						<Divider />
						<Box px="md">
							<JobseekerPersonalInformation
								personalInformation={personalInformationSchema}
							/>
						</Box>
						<Divider />
						<Box px="md">
							<JobseekerProfessionalInformation
								professionalInformation={
									professionalInformationSchema
								}
							/>
						</Box>
						<Divider />
						<Box px="md">
							<JobseekerWorkExperience
								workExperience={workExperience}
							/>
						</Box>
						<Divider />
						<Box px="md">
							<JobseekerEducation
								educationInformation={educationInformation}
							/>
						</Box>
						<Divider />
						<Box px="md">
							<JobseekerProjects projects={projects} />
						</Box>
						<Divider />
						<Box px="md">
							<JobseekerCertificates
								certificates={certificates}
							/>
						</Box>
						<Divider />
						<Box px="md">
							<JobseekerOtherExperiences
								otherExperiences={otherExperiences}
							/>
						</Box>
					</Stack>
				</Card>
			</GridCol>
		</Grid>
	);
};

export default JobseekerProfileWrapper;
