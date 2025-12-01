'use client';

import {SimpleGrid, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import ApprovalFlowList from './approval-flow-list';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import OfferRequisitionCards from './offer-requisition-cards';
import AutoApproval from './auto-approval';

const OfferRequisitionWrapper = (): ReactNode => {
	const t = useTranslations('offer_requisition');

	return (
		<Stack>
			<Title order={6} fw={500} c={LAYOUT_COLORS.BLACK}>
				{t('approval_flow')}
			</Title>
			<ApprovalFlowList />
			<Title order={6} fw={500} c={LAYOUT_COLORS.BLACK}>
				{t('in_range_offer_requisition')}
			</Title>
			<OfferRequisitionCards type="in_range" />
			<Title order={6} fw={500} c={LAYOUT_COLORS.BLACK}>
				{t('above_range_offer_requisition')}
			</Title>
			<OfferRequisitionCards type="above_range" />
			<SimpleGrid cols={{base: 1, sm: 2, lg: 3}} mt="md">
				<AutoApproval />
			</SimpleGrid>
		</Stack>
	);
};

export default OfferRequisitionWrapper;
