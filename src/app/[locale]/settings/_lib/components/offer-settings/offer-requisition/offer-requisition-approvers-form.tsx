'use client';

import {Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {FieldValues, FormProvider} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getRequisitionApproversCounterSchema} from '@settings/_lib/utils/job-vacancy-requisition-schema';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {JOB_VACANCY_REQUISITION_PERMISSIONS} from '@settings/_lib/permissions/settings.job-vacancy-requisition.permissions';
import OfferRequisitionApproversWrapper from './offer-requisition-approvers-wrapper';
import {useOfferRequisitionApproversSubmission} from '@settings/_lib/hooks/offer-requisition/use-offer-requisition-approvers-submission';

const OfferRequisitionApproversForm = ({
	approversData
}: {
	approversData: {
		approversLevelsCounter?: number;
		approvers?: {approver_id: string[]}[];
		auto_approval?: boolean;
		number_of_days?: number;
	};
}): ReactNode => {
	const t = useTranslations('offer_requisition');

	const methods = useZodForm({
		inputSchema: [getRequisitionApproversCounterSchema({t})],
		defaultValues: approversData as FieldValues
	});

	const {onSubmitOfferRequisitionApprovers, isUpdateDisabled, shouldShowApproversListTitle, isLoading} =
		useOfferRequisitionApproversSubmission({
			control: methods.control,
			approversDataLength: approversData.approvers?.length,
			t
		});

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmitOfferRequisitionApprovers)}>
				<OfferRequisitionApproversWrapper shouldShowApproversListTitle={shouldShowApproversListTitle} />

				<Flex justify="flex-end" mt="xl">
					<KbProtected
						requiredPermissions={
							JOB_VACANCY_REQUISITION_PERMISSIONS.canViewJobVacancySettings().requiredPermissions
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

export default OfferRequisitionApproversForm;
