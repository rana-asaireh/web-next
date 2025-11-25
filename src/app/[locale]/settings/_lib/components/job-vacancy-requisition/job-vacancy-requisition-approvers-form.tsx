import {Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import JobVacancyRequisitionApproversWrapper from '@settings/_lib/components/job-vacancy-requisition/job-vacancy-requisition-approvers-wrapper';
import {FieldValues, FormProvider} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getJobVacancyRequisitionApproversCounterSchema} from '@settings/_lib/utils/job-vacancy-requisition-schema';
import {KbButton} from '@bloovo/web-core/ui';
import {useJobVacancyRequisitionApproversSubmission} from '@settings/_lib/hooks/job-vacancy-requisition/use-job-vacancy-requisition-approvers-submission';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {JOB_VACANCY_REQUISITION_PERMISSIONS} from '@settings/_lib/permissions/settings.job-vacancy-requisition.permissions';

const JobVacancyRequisitionApproversForm = ({
	approversData
}: {
	approversData: {
		approversLevelsCounter?: number;
		approvers?: {approver_id: string[]}[];
	};
}): ReactNode => {
	const t = useTranslations('job_vacancy_requisition');
	const methods = useZodForm({
		inputSchema: [getJobVacancyRequisitionApproversCounterSchema({t})],
		defaultValues: approversData as FieldValues
	});
	const approversDataLength = approversData?.approvers?.length || 0;
	const {
		onSubmitJobRequestionApprovers,
		shouldShowApproversListTitle,
		isUpdateDisabled,
		isLoading
	} = useJobVacancyRequisitionApproversSubmission({
		control: methods.control,
		approversDataLength,
		t
	});

	return (
		<FormProvider {...methods}>
			<form
				onSubmit={methods.handleSubmit(onSubmitJobRequestionApprovers)}
			>
				<JobVacancyRequisitionApproversWrapper
					shouldShowApproversListTitle={shouldShowApproversListTitle}
				/>
				<Flex justify="flex-end" mt="xl">
					<KbProtected
						requiredPermissions={
							JOB_VACANCY_REQUISITION_PERMISSIONS.canViewJobVacancySettings()
								.requiredPermissions
						}
					>
						<KbButton
							schema={{
								label: t('update'),
								fullWidth: false,
								type: 'submit',
								disabled: isUpdateDisabled,
								loading: isLoading
							}}
						/>
					</KbProtected>
				</Flex>
			</form>
		</FormProvider>
	);
};

export default JobVacancyRequisitionApproversForm;
