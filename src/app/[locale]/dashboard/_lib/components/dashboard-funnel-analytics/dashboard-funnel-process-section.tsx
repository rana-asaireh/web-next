'use client';

import {Box, Group, ScrollArea, Skeleton, Stack, Text} from '@mantine/core';
import {KbNoResult} from '@bloovo/web-core/ui';
import {DashboardFunnelProcessSectionProps} from '@dashboard/_lib/models/dashboard-funnel-analytics.interface';
import {useTranslations} from 'next-intl';

const DashboardFunnelProcessSection = ({
	processData,
	isLoading,
	noDataLabel
}: DashboardFunnelProcessSectionProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	if (isLoading) {
		return (
			<Stack gap="md">
				{[...Array(4)].map((_, index) => (
					<Group key={index} gap="sm" align="flex-start" wrap="nowrap">
						<Skeleton w={8} h={44} radius="xl" />
						<Stack gap={4} flex={1}>
							<Skeleton h={16} w={70} />
							<Skeleton h={12} w="100%" />
						</Stack>
					</Group>
				))}
			</Stack>
		);
	}

	if (!processData.length) return <KbNoResult label={noDataLabel} />;

	return (
		<ScrollArea.Autosize mah={380} offsetScrollbars scrollbarSize={6}>
			<Stack gap="md">
				{processData.map((item, index) => (
					<Group key={index} gap="lg" align="stretch" wrap="nowrap">
						<Box w={10} miw={12} bg="primary.4" bdrs="md" mih={66} style={{flexShrink: 0}} />
						<Stack gap={2} justify="center">
							<Text fw={700} size="md" c="primary.6">
								{item.avg_days} {t('days')}
							</Text>
							<Text size="sm" c="misc.5">
								{item.label}
							</Text>
						</Stack>
					</Group>
				))}
			</Stack>
		</ScrollArea.Autosize>
	);
};

export default DashboardFunnelProcessSection;
