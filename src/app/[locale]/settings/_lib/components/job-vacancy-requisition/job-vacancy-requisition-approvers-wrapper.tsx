import {Stack, Title} from '@mantine/core';
import {ReactNode} from 'react';
import JobVacancyRequisitionApproversCounter from './job-vacancy-requisition-approvers-counter';
import JobVacancyRequisitionApproversList from './job-vacancy-requisition-approvers-list';
import {useTranslations} from 'next-intl';

const JobVacancyRequisitionApproversWrapper = ({
	shouldShowApproversListTitle
}: {
	shouldShowApproversListTitle: boolean;
}): ReactNode => {
	const t = useTranslations('job_vacancy_requisition');

	return (
		<Stack gap="lg">
			<JobVacancyRequisitionApproversCounter />
			{shouldShowApproversListTitle && (
				<>
					<Title order={6} fw={500}>
						{t('approvers_list')}
					</Title>
					<JobVacancyRequisitionApproversList />
				</>
			)}
		</Stack>
	);
};

export default JobVacancyRequisitionApproversWrapper;
