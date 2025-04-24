'use client';

import React from 'react';
import JbListPrimaryMiniInfoCardsWrapper from '@/core/ui/components/jb-list-primary-mini-info-cards-wrapper/jb-list-primary-mini-info-cards-wrapper';
import {applicationMiniInfoCards} from '@jobs/_lib/utils/application-card';
import {SimpleGrid} from '@mantine/core';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IJobApplications} from '@jobs/_lib/models/job-applications';
import {IJobseeker} from '@users/_lib/models/user.interface';
import {useTranslations} from 'next-intl';
import useJbFetch from '@/core/hooks/use-jb-fetch';

const ApplicationMiniInfoCard = ({
	index,
	queryString
}: {
	index: number;
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const {data} = useJbFetch<IJobApplications>({
		url: JOBS_API_LINKS.JOB_APPLICATIONS_LIST + queryString
	});
	const {jobseeker} = data?.docs?.[index] || {};

	const nationality = (jobseeker as IJobseeker)?.nationality;
	const yearsOfExperience = (jobseeker as IJobseeker)?.yearsOfExperience;
	const highestEducation = (jobseeker as IJobseeker)?.highestEducation;
	const expectedMonthSalary = (jobseeker as IJobseeker)?.expectedMonthSalary;

	const JobSubmissionSchema = applicationMiniInfoCards({
		t,
		nationality: nationality?.translations || nationality?.name,
		yearsOfExperience,
		highestEducation:
			highestEducation?.translations || highestEducation?.name,
		expectedMonthSalary
	});

	return (
		<SimpleGrid cols={{base: 2, lg: 2, xl: 4}} spacing="sm">
			<JbListPrimaryMiniInfoCardsWrapper
				t={t}
				miniInfoCards={JobSubmissionSchema}
			/>
		</SimpleGrid>
	);
};

export default ApplicationMiniInfoCard;
