'use client';

import {Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {FormProvider} from 'react-hook-form';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {JOB_VACANCY_REQUISITION_PERMISSIONS} from '@settings/_lib/permissions/settings.job-vacancy-requisition.permissions';
import OfferRequisitionApproversWrapper from './offer-requisition-approvers-wrapper';
import {useOfferRequisitionApproversSubmission} from '@settings/_lib/hooks/offer-requisition/use-offer-requisition-approvers-submission';
import useOfferRequisition from '@settings/_lib/hooks/offer-requisition/use-offer-requisition';
import KbSubmitFormButton from '@core-adapter/_lib/components/kb-submit-form-button/kb-submit-form-button';

const OfferRequisitionApproversForm = (): ReactNode => {
	const t = useTranslations('offer_requisition');
	const {approversData, methods} = useOfferRequisition();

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
						<KbSubmitFormButton
							buttonSchema={{
								label: t('update'),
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
