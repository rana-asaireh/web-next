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

const OfferRequisitionApproversPage = (): ReactNode => {
	const t = useTranslations('offer_requisition');
	const {isLoading} = useOfferRequisition();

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

						<OfferRequisitionApproversForm />
					</Stack>
				</Paper>
			)}
		</>
	);
};

export default OfferRequisitionApproversPage;
