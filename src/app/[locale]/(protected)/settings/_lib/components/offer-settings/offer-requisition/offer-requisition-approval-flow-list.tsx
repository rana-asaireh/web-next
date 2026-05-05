'use client';

import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {SimpleGrid, Text} from '@mantine/core';
import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {APPROVAL_FLOW_OPTIONS} from '@settings/_lib/constants/offer-settings.constant';
import RequisitionApprovalFlowItem from './offer-requisition-approval-flow-item';
import useOfferRequisition from '@settings/_lib/hooks/offer-requisition/use-offer-requisition';

const RequisitionApprovalFlowList = (): ReactNode => {
	const t = useTranslations('offer_requisition');
	const {
		isApproverFirst,
		isApprovalFlowSubmitting,
		isConfirmationModalOpened,
		closeConfirmationModal,
		onApprovalFlowSelectionClick,
		onConfirmApprovalFlowChange
	} = useOfferRequisition();

	return (
		<>
			<SimpleGrid cols={{xs: 2, md: 3}}>
				{APPROVAL_FLOW_OPTIONS.map((item) => {
					const approversFirst = item.approvers_first;

					return (
						<RequisitionApprovalFlowItem
							key={item.title}
							item={{...item, isApproverFirst: isApproverFirst === approversFirst}}
							onClick={() => onApprovalFlowSelectionClick({approversFirst})}
						/>
					);
				})}
			</SimpleGrid>

			<KbModal
				opened={isConfirmationModalOpened}
				onCloseModal={closeConfirmationModal}
				setOpened={(opened) => {
					if (!opened) {
						closeConfirmationModal();
					}
				}}
				onSubmitClick={onConfirmApprovalFlowChange}
				isModalFooterDisabled={isApprovalFlowSubmitting}
				modalSchema={{
					title: t('confirm_changes_title'),
					submitLabel: t('confirm'),
					closeLabel: t('cancel'),
					closeIcon: true,
					disabled: isApprovalFlowSubmitting,
					size: 'md'
				}}
			>
				<Text size="md">{t('confirm_changes_message')}</Text>
			</KbModal>
		</>
	);
};

export default RequisitionApprovalFlowList;
