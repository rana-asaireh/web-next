'use client';

import {Box, SimpleGrid} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getJobVacancyRequisitionApproverSchema} from '@settings/_lib/utils/job-vacancy-requisition-schema';
import {useTranslations} from 'next-intl';
import {useJobVacancyRequisitionApproversList} from '@settings/_lib/hooks/job-vacancy-requisition/use-job-vacancy-requisition-approvers-list';
import {ReactNode} from 'react';

/**
 * JobVacancyRequisitionApproversList
 * Dynamically renders a list of approver select fields based on the counter value.
 */
const JobVacancyRequisitionApproversList = (): ReactNode => {
	const t = useTranslations('job_vacancy_requisition');
	const {fields, approversList} = useJobVacancyRequisitionApproversList();

	return (
		<SimpleGrid cols={{base: 1, sm: 2}}>
			{fields.map((field, index) => (
				<Box key={field.id} bg="#f6f7fb" bdrs="lg" p="lg">
					<KbInputsRenderer
						inputSchema={getJobVacancyRequisitionApproverSchema({
							t,
							index,
							approversList
						})}
					/>
				</Box>
			))}
		</SimpleGrid>
	);
};

export default JobVacancyRequisitionApproversList;
