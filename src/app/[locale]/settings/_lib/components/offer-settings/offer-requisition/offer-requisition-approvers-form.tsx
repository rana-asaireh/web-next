'use client';

import {Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {FormProvider} from 'react-hook-form';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import OfferRequisitionApproversWrapper from './offer-requisition-approvers-wrapper';
import {useOfferRequisitionApproversSubmission} from '@settings/_lib/hooks/offer-requisition/use-offer-requisition-approvers-submission';
import useOfferRequisition from '@settings/_lib/hooks/offer-requisition/use-offer-requisition';
import KbSubmitFormButton from '@core-adapter/_lib/components/kb-submit-form-button/kb-submit-form-button';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';

const OfferRequisitionApproversForm = (): ReactNode => {
	const t = useTranslations('offer_requisition');
	const {approversData, methods} = useOfferRequisition();

	const {onSubmitOfferRequisitionApprovers, isUpdateDisabled, shouldShowApproversListTitle, isLoading} =
		useOfferRequisitionApproversSubmission({
			control: methods.control,
			approversDataLength: approversData.approvers?.length
		});

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmitOfferRequisitionApprovers)}>
				<OfferRequisitionApproversWrapper shouldShowApproversListTitle={shouldShowApproversListTitle} />

				<Flex justify="flex-end" mt="xl">
					<KbProtected
						requiredPermissions={
							SETTINGS_OFFERS_PERMISSIONS.canViewOfferRequisitionSettingsPage().requiredPermissions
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
