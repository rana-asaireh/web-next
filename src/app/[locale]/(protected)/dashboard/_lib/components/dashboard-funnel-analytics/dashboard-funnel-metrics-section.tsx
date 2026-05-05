import {Grid, ScrollArea, Skeleton, SimpleGrid} from '@mantine/core';
import {KbNoResult, KbStatisticCard} from '@bloovo/web-core/ui';
import {IDashboardFunnelMetricsSectionProps} from '@dashboard/_lib/models/dashboard-funnel-analytics.interface';
import {STAGES_ORDER} from '@jobs/_lib/constants/constants';
import {toTitleCase} from '@dashboard/_lib/utils/dashboard-funnel-analytics';

const DashboardFunnelMetricsSection = ({
	funnelData,
	isLoading,
	noDataLabel
}: IDashboardFunnelMetricsSectionProps): React.ReactNode => {
	if (isLoading) {
		return (
			<SimpleGrid cols={2} spacing="sm">
				{[...Array(6)].map((_, index) => (
					<Skeleton key={index} h={70} radius="md" />
				))}
			</SimpleGrid>
		);
	}

	if (!funnelData.length) return <KbNoResult label={noDataLabel} />;

	const isOdd = funnelData.length % 2 !== 0;

	return (
		<ScrollArea.Autosize mah={380} offsetScrollbars scrollbarSize={6}>
			<Grid gutter="sm">
				{funnelData.map((item, index) => {
					const isLastOdd = isOdd && index === funnelData.length - 1;
					const isUnsuccessful = item.order === STAGES_ORDER.UNSUCCESSFUL;

					return (
						<Grid.Col key={index} span={isLastOdd ? 12 : 6}>
							<KbStatisticCard
								label={toTitleCase({text: item.label})}
								value={`${item.percentage.toFixed(0)}%`}
								valueColor={isUnsuccessful ? 'red.6' : undefined}
								bgInfoCard={isUnsuccessful ? 'red.0' : 'primary.0'}
								isCenter={false}
							/>
						</Grid.Col>
					);
				})}
			</Grid>
		</ScrollArea.Autosize>
	);
};

export default DashboardFunnelMetricsSection;
