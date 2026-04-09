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
						<Skeleton w={5} h={44} radius="xl" />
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
					<Group key={index} gap="sm" align="stretch" wrap="nowrap">
						<Box w={5} miw={5} bg="primary.5" style={{borderRadius: 4, minHeight: 44, flexShrink: 0}} />
						<Stack gap={2} justify="center">
							<Text fw={700} size="sm" c="primary.6" lh={1.3}>
								{item.avg_days} {t('days')}
							</Text>
							<Text size="xs" c="primary.8" lh={1.4}>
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
