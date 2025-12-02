import {Stack, Title} from '@mantine/core';
import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import ApproversCounter from '@settings/_lib/components/approvers-counter/approvers-counter';
import OfferRequisitionApproversList from './offer-requisition-approvers-list';

const OfferRequisitionApproversWrapper = ({
	shouldShowApproversListTitle
}: {
	shouldShowApproversListTitle: boolean;
}): ReactNode => {
	const t = useTranslations('offer_requisition');

	return (
		<Stack gap="lg">
			<ApproversCounter t={t} name="approversLevelsCounter" />
			{shouldShowApproversListTitle && (
				<Title order={6} fw={500}>
					{t('approvers_list')}
				</Title>
			)}
			<OfferRequisitionApproversList />
		</Stack>
	);
};

export default OfferRequisitionApproversWrapper;
