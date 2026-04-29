'use client';

import {Paper, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {JOB_VACANCY_REQUISITION_ROUTES} from '@settings/_lib/constants/routes.constants';
import JobVacancyRequisitionApproversForm from '@settings/_lib/components/job-vacancy-requisition/job-vacancy-requisition-approvers-form';
import useJobVacancyRequisitionApprovers from '@settings/_lib/hooks/job-vacancy-requisition/use-job-vacancy-requisition-approvers';
import JobVacancyRequisitionSkeleton from '@settings/_lib/components/job-vacancy-requisition/job-vacancy-requisition-skeleton';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

const JobVacancyRequisitionApproversPage = (): ReactNode => {
	const t = useTranslations('job_vacancy_requisition');
	const {approvers, isLoading} = useJobVacancyRequisitionApprovers();

	if (isLoading) return <JobVacancyRequisitionSkeleton />;

	return (
		<Paper p="md">
			<Stack gap="0">
				<KbBackWithTitle
					title={t('job_vacancy_requisition')}
					withBack={true}
					route={getRouteWithLocale({
						route: JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION
					})}
				/>

				<JobVacancyRequisitionApproversForm
					approversData={{
						approversLevelsCounter: approvers?.length,
						approvers
					}}
				/>
			</Stack>
		</Paper>
	);
};

export default JobVacancyRequisitionApproversPage;
