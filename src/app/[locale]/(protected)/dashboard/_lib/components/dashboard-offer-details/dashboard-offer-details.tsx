'use client';

import {useState} from 'react';
import {Card, CardSection, Stack, Text, UnstyledButton} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useDashboardOffers} from '../../hooks/use-dashboard-offers';
import {IconFileText} from '@tabler/icons-react';
import {KbNoResult} from '@bloovo/web-core/ui';
import KbAnalyticsCard from '@core-adapter/_lib/components/kb-analytics-card/kb-analytics-card';
import DashboardAnalyticsModal from '../dashboard-analytics-modal/dashboard-analytics-modal';
import {offersSchema} from '@dashboard/_lib/utils/analytics-modal-schemas/offers-schema';
import {IDashboardAnalyticsModalParams} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';

const DashboardOfferDetails = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {offersData, isLoading} = useDashboardOffers();

	const [modalParams, setModalParams] = useState<IDashboardAnalyticsModalParams | null>(null);
	const closeModal = (): void => setModalParams(null);

	const openRejectedModal = (): void => setModalParams({isRejectedOffer: true});
	const openAcceptedModal = (): void => setModalParams({isRejectedOffer: false});

	return (
		<>
			<Card h="100%">
				<CardSection withBorder inheritPadding py="md">
					{isLoading && (
						<Stack>
							<KbAnalyticsCard label="" value="" isLoading={true} />
							<KbAnalyticsCard label="" value="" isLoading={true} />
						</Stack>
					)}
					{!isLoading && !offersData && <KbNoResult label={t('no_available_data')} />}
					{!isLoading && offersData && (
						<Stack>
							<UnstyledButton onClick={openRejectedModal} w="100%">
								<KbAnalyticsCard
									label={
										<Text size="md" c="misc.5">
											{t('rejected_offers')}
										</Text>
									}
									value={(offersData.total_number_of_rejected_offers ?? 0).toString()}
									icon={IconFileText}
									iconPosition="left"
									iconSize={44}
									iconColor="pink.5"
								/>
							</UnstyledButton>

							<UnstyledButton onClick={openAcceptedModal} w="100%">
								<KbAnalyticsCard
									label={<Text c="misc.5">{t('accepted_offers')}</Text>}
									value={(offersData.total_number_of_accepted_offers ?? 0).toString()}
									icon={IconFileText}
									iconPosition="left"
									iconSize={44}
									iconColor="primary"
								/>
							</UnstyledButton>
						</Stack>
					)}
				</CardSection>
			</Card>

			<DashboardAnalyticsModal
				schema={offersSchema}
				params={modalParams ?? {}}
				opened={!!modalParams}
				onClose={closeModal}
			/>
		</>
	);
};

export default DashboardOfferDetails;
