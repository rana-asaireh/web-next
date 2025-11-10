'use client';

import {Card, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';

const JobVacancyRequisitionApproversPage = (): ReactNode => {
	const t = useTranslations('job_vacancy_requisition');

	return (
		<Card>
			<Stack>
				<Title order={5} fw={500}>
					{t('job_vacancy_requisition')}
				</Title>
			</Stack>
		</Card>
	);
};

export default JobVacancyRequisitionApproversPage;
