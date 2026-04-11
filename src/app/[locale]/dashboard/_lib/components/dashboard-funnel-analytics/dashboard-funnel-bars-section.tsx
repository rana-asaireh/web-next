'use client';

import {Box, ScrollArea, Skeleton, Stack, Text} from '@mantine/core';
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
				<Stack gap="xs" mt="xs">
					{rejectedItems.map((item, index) => {
						const barWidth = item.percentage > 0 ? item.percentage : 5;

						return (
							<Box
								key={index}
								px="xs"
								py={6}
								bg="red.0"
								w={`${barWidth}%`}
								miw={110}
								style={{
									border: '1px dashed var(--mantine-color-red-4)',
									borderRadius: '2px 6px 6px 2px'
								}}
							>
								<Text fw={700} size="xs" c="red.6">
									{item.rejected}
								</Text>
								<Text size="xs" c="red.5">
									{item.label}
								</Text>
							</Box>
						);
					})}
				</Stack>
			)}
		</ScrollArea.Autosize>
	);
};

export default DashboardFunnelBarsSection;
