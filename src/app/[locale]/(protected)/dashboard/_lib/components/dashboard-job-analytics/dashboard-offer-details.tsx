'use client';

import React, {useState} from 'react';
import {Card, Stack, UnstyledButton, Box, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useDashboardOffers} from '@dashboard/_lib/hooks/use-dashboard-offers';
import {IconFileText} from '@tabler/icons-react';
import {KbNoResult, KbStatisticCard} from '@bloovo/web-core/ui';
import DashboardAnalyticsModal from '@dashboard/_lib/components/dashboard-job-analytics/dashboard-analytics-modal/dashboard-analytics-modal';
import {offersSchema} from '@dashboard/_lib/utils/analytics-modal-schemas/dashboard-offers-modal';
import {IDashboardAnalyticsModalParams} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import {iconWithColor} from '@dashboard/_lib/utils/dashboard';

const DashboardOfferDetails = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {offersData, isLoading} = useDashboardOffers();
	const [modalParams, setModalParams] = useState<IDashboardAnalyticsModalParams | null>(null);
	const closeModal = (): void => setModalParams(null);
	const openRejectedModal = (): void => setModalParams({isRejectedOffer: true});
	const openAcceptedModal = (): void => setModalParams({isRejectedOffer: false});
	const RejectedIcon = iconWithColor(IconFileText, 'var(--mantine-color-pink-5)');
	const AcceptedIcon = iconWithColor(IconFileText, 'var(--mantine-color-primary-6)');

	return (
		<Stack gap="xs" h="100%">
			<Title order={5} tt="uppercase" fw="500" c="primary">
				{t('offer_details')}
			</Title>
			<Card h="100%">
				<Card.Section withBorder inheritPadding py="md">
					{isLoading && (
						<Stack>
							<KbStatisticCard label="" value="" isLoading={true} />
							<KbStatisticCard label="" value="" isLoading={true} />
						</Stack>
					)}
					{!isLoading && !offersData && <KbNoResult label={t('no_available_data')} />}
					{!isLoading && offersData && (
						<Stack>
							<UnstyledButton onClick={openRejectedModal} w="100%">
								<Box bd="1px solid var(--mantine-border-light)" bdrs="md">
									<KbStatisticCard
										label={t('rejected_offers')}
										value={(offersData.total_number_of_rejected_offers ?? 0).toString()}
										LeftIcon={RejectedIcon}
										bgInfoCard="white"
									/>
								</Box>
							</UnstyledButton>

							<UnstyledButton onClick={openAcceptedModal} w="100%">
								<Box bd="1px solid var(--mantine-border-light)" bdrs="md">
									<KbStatisticCard
										label={t('accepted_offers')}
										value={(offersData.total_number_of_accepted_offers ?? 0).toString()}
										LeftIcon={AcceptedIcon}
										bgInfoCard="white"
									/>
								</Box>
							</UnstyledButton>
						</Stack>
					)}
				</Card.Section>
			</Card>

			<DashboardAnalyticsModal
				schema={offersSchema}
				params={modalParams ?? {}}
				opened={!!modalParams}
				onClose={closeModal}
			/>
		</Stack>
	);
};

export default DashboardOfferDetails;
