'use client';

import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import JobVacancyRequisitionCards from '@settings/_lib/components/job-vacancy-requisition/job-vacancy-requisition-cards';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';

const JobVacancyRequisitionPage = (): ReactNode => {
	const t = useTranslations('job_vacancy_requisition');

	return (
		<Stack gap="0">
			<KbBackWithTitle title={t('job_vacancy_requisition')} />
			<JobVacancyRequisitionCards />
		</Stack>
	);
};

export default JobVacancyRequisitionPage;
