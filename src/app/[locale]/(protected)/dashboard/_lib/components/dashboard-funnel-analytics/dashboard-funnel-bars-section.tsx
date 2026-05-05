import {Box, ScrollArea, Skeleton, Stack, Text, useDirection} from '@mantine/core';
import {KbNoResult} from '@bloovo/web-core/ui';
import {IDashboardFunnelBarsSectionProps} from '@dashboard/_lib/models/dashboard-funnel-analytics.interface';
import DashboardFunnelBar from './dashboard-funnel-bar';
import {getFunnelBarsRejectedItems, getFunnelBarWidth} from '@dashboard/_lib/utils/dashboard-funnel-analytics';

const DashboardFunnelBarsSection = ({
	funnelData,
	isLoading,
	noDataLabel
}: IDashboardFunnelBarsSectionProps): React.ReactNode => {
	const {dir} = useDirection();
	const isRtl = dir === 'rtl';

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

	const rejectedItems = getFunnelBarsRejectedItems({funnelData});

	return (
		<ScrollArea.Autosize mah={380} offsetScrollbars scrollbarSize={6}>
			<Stack gap="xs">
				{funnelData.map((item, index) => (
					<DashboardFunnelBar
						key={index}
						item={item}
						index={index}
						isLast={index === funnelData.length - 1}
					/>
				))}
			</Stack>
			{rejectedItems.length > 0 && (
				<Stack gap="xs" mt="xs">
					{rejectedItems.map((item, index) => {
						const isLast = index === rejectedItems.length - 1;
						const barWidth = getFunnelBarWidth({percentage: item.percentage, isLast});

						return (
							<Box
								key={index}
								px="sm"
								py="xs"
								mih={44}
								bg="red.0"
								w={`${barWidth}%`}
								miw={110}
								style={{
									border: '1px dashed var(--mantine-color-red-4)',
									borderRadius: isLast ? '6px' : isRtl ? '6px 0 0 6px' : '0 6px 6px 0'
								}}
							>
								<Text fw={700} size="xs" c="red.6">
									{item.rejected}
								</Text>
								<Text size="xs" c="red.5" style={{wordBreak: 'break-word'}}>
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
