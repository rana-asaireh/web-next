'use client';

import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import JobVacancyRequisitionSkeleton from '@settings/_lib/components/job-vacancy-requisition/job-vacancy-requisition-skeleton';
import {Paper, Stack} from '@mantine/core';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import useOfferRequisition from '@settings/_lib/hooks/offer-requisition/use-offer-requisition';
import OfferRequisitionApproversForm from '@settings/_lib/components/offer-settings/offer-requisition/offer-requisition-approvers-form';
import {useSearchParams} from 'next/navigation';

const OfferRequisitionApproversPage = (): ReactNode => {
	const t = useTranslations('offer_requisition');
	const {offerRequisitionData, isLoading} = useOfferRequisition();
	const searchParams = useSearchParams();
	const inRange = searchParams.get('inRange') === 'true';

	const {in_range_final_approvers, above_range_final_approvers, auto_approve, number_of_days} =
		offerRequisitionData || {};
	const selectedApprovers = inRange ? (in_range_final_approvers ?? []) : (above_range_final_approvers ?? []);
	const approvers = selectedApprovers.map((level) => ({
		approver_id: level.approvers.map((approver) => approver._id)
	}));

	return (
		<>
			{isLoading ? (
				<JobVacancyRequisitionSkeleton />
			) : (
				<Paper p="md">
					<Stack gap="0">
						<KbBackWithTitle
							title={t('offer_requisition')}
							withBack
							route={getRouteWithLocale({
								route: OFFER_SETTINGS_ROUTES.OFFER_REQUISITION
							})}
						/>

						<OfferRequisitionApproversForm
							approversData={{
								approversLevelsCounter: approvers.length,
								approvers,
								auto_approval: !!auto_approve,
								number_of_days: number_of_days
							}}
						/>
					</Stack>
				</Paper>
			)}
		</>
	);
};

export default OfferRequisitionApproversPage;
