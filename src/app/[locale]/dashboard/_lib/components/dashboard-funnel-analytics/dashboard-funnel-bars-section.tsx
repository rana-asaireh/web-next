'use client';

import {Box, ScrollArea, SimpleGrid, Skeleton, Stack, Text} from '@mantine/core';
import {KbNoResult} from '@bloovo/web-core/ui';
import {DashboardFunnelBarsSectionProps} from '@dashboard/_lib/models/dashboard-funnel-analytics.interface';
import DashboardFunnelBar from './dashboard-funnel-bar';

const DashboardFunnelBarsSection = ({
	funnelData,
	isLoading,
	noDataLabel
}: DashboardFunnelBarsSectionProps): React.ReactNode => {
	if (isLoading) {
		return (
			<Stack gap="xs">
				{[...Array(5)].map((_, index) => (
					<Skeleton key={index} h={44} radius="sm" />
				))}
			</Stack>
		);
	}

	if (!funnelData.length) return <KbNoResult label={noDataLabel} />;

	const rejectedItems = funnelData.filter((item) => item.rejected > 0);

	return (
		<ScrollArea.Autosize mah={380} offsetScrollbars scrollbarSize={6}>
			<Stack gap="xs">
				{funnelData.map((item, index) => (
					<DashboardFunnelBar key={index} item={item} index={index} />
				))}
			</Stack>
			{rejectedItems.length > 0 && (
				<SimpleGrid cols={{base: 1, sm: 2}} spacing="xs" mt="sm">
					{rejectedItems.map((item, index) => (
						<Box
							key={index}
							px="xs"
							py={6}
							bg="red.0"
							style={{border: '1px dashed var(--mantine-color-red-3)', borderRadius: 6}}
						>
							<Text size="xs" fw={700} c="red.5" lh={1.3}>
								{item.rejected}
							</Text>
							<Text size="xs" fw={500} c="red.4" lh={1.3}>
								{item.label}
							</Text>
						</Box>
					))}
				</SimpleGrid>
			)}
		</ScrollArea.Autosize>
	);
};

export default DashboardFunnelBarsSection;
