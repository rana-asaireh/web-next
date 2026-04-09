'use client';

import {Card, CardSection, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useDashboardOffers} from './hooks/use-dashboard-offers';
import {IconFileText} from '@tabler/icons-react';
import {KbNoResult} from '@bloovo/web-core/ui';
import KbAnalyticsCard from '@core-adapter/_lib/components/kb-analytics-card/kb-analytics-card';

const DashboardOfferDetails = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {offersData, isLoading} = useDashboardOffers();

	const renderContent = () => {
		if (isLoading) {
			return (
				<Stack gap="md">
					<KbAnalyticsCard label="" value="" isLoading={true} />
					<KbAnalyticsCard label="" value="" isLoading={true} />
				</Stack>
			);
		}
		if (!offersData) {
			return <KbNoResult label={t('no_available_data')} />;
		}

		return (
			<Stack gap="md">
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
				<KbAnalyticsCard
					label={
						<Text size="md" c="misc.5">
							{t('accepted_offers')}
						</Text>
					}
					value={(offersData.total_number_of_accepted_offers ?? 0).toString()}
					icon={IconFileText}
					iconPosition="left"
					iconSize={44}
					iconColor="primary"
				/>
			</Stack>
		);
	};

	return (
		<Card h="100%">
			<CardSection withBorder inheritPadding py="md">
				{renderContent()}
			</CardSection>
		</Card>
	);
};

export default DashboardOfferDetails;
