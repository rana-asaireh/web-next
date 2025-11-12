'use client';

import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';
import {Card, Flex, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {JOB_VACANCY_REQUISITION_ROUTES} from '@settings/_lib/constants/routes.constants';
import JobVacancyRequisitionApproversForm from '@settings/_lib/components/job-vacancy-requisition/job-vacancy-requisition-approvers-form';
import useJobVacancyRequisitionApprovers from '@settings/_lib/hooks/job-vacancy-requisition/use-job-vacancy-requisition-approvers';
import JobVacancyRequisitionSkeleton from '@settings/_lib/components/job-vacancy-requisition/job-vacancy-requisition-skeleton';

const JobVacancyRequisitionApproversPage = (): ReactNode => {
	const t = useTranslations('job_vacancy_requisition');
	const {approvers, isLoading} = useJobVacancyRequisitionApprovers();

	if (isLoading) return <JobVacancyRequisitionSkeleton />;

	return (
		<Card>
			<Stack>
				<Flex justify="space-between" align="center">
					<Title fz="18px" fw={500}>
						{t('job_vacancy_requisition')}
					</Title>
					<KbBack
						route={
							JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION
						}
					/>
				</Flex>

				<JobVacancyRequisitionApproversForm
					approversData={{
						approversLevelsCounter: approvers?.length,
						approvers
					}}
				/>
			</Stack>
		</Card>
	);
};

export default JobVacancyRequisitionApproversPage;
