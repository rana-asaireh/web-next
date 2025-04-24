'use client';

import React from 'react';
import JbListPrimaryMiniInfoCardsWrapper from '@/core/ui/components/jb-list-primary-mini-info-cards-wrapper/jb-list-primary-mini-info-cards-wrapper';
import {SimpleGrid} from '@mantine/core';
import {getJobMiniInfoCards, numberOfDaysOpen} from '@jobs/_lib/utils/job-card';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IJobsList} from '@jobs/_lib/models/jobs-list';
import {useTranslations} from 'next-intl';
import useJbFetch from '@/core/hooks/use-jb-fetch';

const JobCardFooter = ({
	index,
	queryString
}: {
	index: number;
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const {data} = useJbFetch<IJobsList>({
		url: `${JOBS_API_LINKS.JOBS_LIST}${queryString}`
	});
	const {jobInformation, views, applicantsCount, closedVacanciesCount, _id} =
		data?.docs?.[index] || {};
	const miniInfoCards = getJobMiniInfoCards({
		t,
		numberOfVacancies: jobInformation?.numberOfVacancies,
		views,
		numberOfDaysOpen: numberOfDaysOpen({
			startDate: jobInformation?.startDate || '',
			endDate: jobInformation?.expiryDate || ''
		}),
		applicantsCount,
		closedVacanciesCount,
		jobId: _id || ''
	});

	return (
		<SimpleGrid cols={{sm: 2, lg: 4, xl: 5}} spacing="sm">
			<JbListPrimaryMiniInfoCardsWrapper
				t={t}
				miniInfoCards={miniInfoCards}
			/>
		</SimpleGrid>
	);
};

export default JobCardFooter;
