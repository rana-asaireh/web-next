'use client';

import {Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import JobVacancyRequisitionCards from '@settings/_lib/components/job-vacancy-requisition/job-vacancy-requisition-cards';

const JobVacancyRequisitionPage = (): ReactNode => {
	const t = useTranslations('job_vacancy_requisition');

	return (
		<Stack>
			<Title order={6} fw={500}>
				{t('job_vacancy_requisition')}
			</Title>
			<JobVacancyRequisitionCards />
		</Stack>
	);
};

export default JobVacancyRequisitionPage;
