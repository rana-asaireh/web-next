'use client';

import {SimpleGrid, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import RequisitionApprovalFlowList from './offer-requisition-approval-flow-list';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import OfferRequisitionCards from './offer-requisition-cards';
import AutoApproval from './offer-requisition-auto-approval';
import {FormProvider} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getOfferRequisitionAutoApprovalSchema} from '@settings/_lib/utils/offer-requisition-schema';

const OfferRequisitionWrapper = (): ReactNode => {
	const t = useTranslations('offer_requisition');
	const autoApprovalSchema = getOfferRequisitionAutoApprovalSchema({t});
	const methods = useZodForm({inputSchema: autoApprovalSchema});

	return (
		<FormProvider {...methods}>
			<Stack>
				<Title order={6} fw={500} c={LAYOUT_COLORS.BLACK}>
					{t('approval_flow')}
				</Title>
				<RequisitionApprovalFlowList />
				<Title order={6} fw={500} c={LAYOUT_COLORS.BLACK}>
					{t('in_range_offer_requisition')}
				</Title>
				<OfferRequisitionCards methods={methods} type="in_range" />
				<Title order={6} fw={500} c={LAYOUT_COLORS.BLACK}>
					{t('above_range_offer_requisition')}
				</Title>
				<OfferRequisitionCards methods={methods} type="above_range" />
				<SimpleGrid cols={{base: 1, sm: 2, lg: 3}} mt="md">
					<AutoApproval methods={methods} />
				</SimpleGrid>
			</Stack>
		</FormProvider>
	);
};

export default OfferRequisitionWrapper;
