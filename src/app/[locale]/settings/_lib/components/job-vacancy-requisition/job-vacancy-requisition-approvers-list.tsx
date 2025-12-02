import {Box, SimpleGrid} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getRequisitionApproverSchema} from '@settings/_lib/utils/job-vacancy-requisition-schema';
import {useTranslations} from 'next-intl';
import {useRequisitionApproversList} from '@settings/_lib/hooks/use-requisition-approvers-list';
import {ReactNode} from 'react';

/**
 * JobVacancyRequisitionApproversList
 * Dynamically renders a list of approver select fields based on the counter value.
 */
const JobVacancyRequisitionApproversList = (): ReactNode => {
	const t = useTranslations('job_vacancy_requisition');
	const {fields} = useRequisitionApproversList();

	return (
		<SimpleGrid cols={{base: 1, sm: 2}}>
			{fields.map((field, index) => (
				<Box key={field.id} bg="#f6f7fb" bdrs="lg" p="lg">
					<KbInputsRenderer
						inputSchema={getRequisitionApproverSchema({
							t,
							index
						})}
					/>
				</Box>
			))}
		</SimpleGrid>
	);
};

export default JobVacancyRequisitionApproversList;
