'use client';

import {Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {FormProvider} from 'react-hook-form';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import OfferRequisitionApproversWrapper from './offer-requisition-approvers-wrapper';
import {useOfferRequisitionApproversSubmission} from '@settings/_lib/hooks/offer-requisition/use-offer-requisition-approvers-submission';
import useOfferRequisition from '@settings/_lib/hooks/offer-requisition/use-offer-requisition';
import {KbFormButtonWrapper} from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {KbButton} from '@bloovo/web-core/ui';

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
						<KbFormButtonWrapper>
							<KbButton
								schema={{
									label: t('update'),
									type: 'submit',
									disabled: isUpdateDisabled,
									loading: isLoading
								}}
							/>
						</KbFormButtonWrapper>
					</KbProtected>
				</Flex>
			</form>
		</FormProvider>
	);
};

export default OfferRequisitionApproversForm;
