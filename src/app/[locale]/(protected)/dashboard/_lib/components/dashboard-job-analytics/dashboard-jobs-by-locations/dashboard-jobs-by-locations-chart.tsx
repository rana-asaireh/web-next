import {Box, ScrollArea, useDirection} from '@mantine/core';
import {IDashboardJobsByLocationsChartProps} from '@dashboard/_lib/models/dashboard-jobs-by-locations.interface';
import {DIRECTIONS} from '@bloovo/web-core/constants';
import {KbBarChart} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const DashboardJobsByLocationsChart = ({
	t,
	jobsByLocationData,
	isFilterByCountry
}: IDashboardJobsByLocationsChartProps): React.ReactNode => {
	const {jobs_by_country, country, city} = jobsByLocationData ?? {};
	const chartData = isFilterByCountry ? jobs_by_country || country?.buckets : city?.buckets;
	const {dir: direction} = useDirection();
	const data = direction === DIRECTIONS.LTR ? chartData : chartData?.toReversed();

	return (
		<ScrollArea h={300} type="auto" my="md" offsetScrollbars scrollbarSize={6}>
			{chartData && (
				<Box miw={(chartData?.length || 0) * 100 + 20}>
					<KbBarChart
						py="lg"
						tooltipProps={{
							wrapperStyle: {
								direction,
								right: 0,
								maxWidth: 150
							}
						}}
						data={data || []}
						barProps={{
							radius: [4, 4, 0, 0],
							maxBarSize: 30
						}}
						withBarValueLabel
						series={[
							{
								name: 'doc_count',
								label: t('no_of_jobs_series_title'),
								color: 'primary'
							}
						]}
						dataKey={'key_as_string'}
						h={280}
						withYAxis
						withXAxis
						gridAxis="xy"
						xAxisProps={{
							tick: {
								fill: LAYOUT_COLORS.HEADING,
								fontSize: 12
							}
						}}
					></KbBarChart>
				</Box>
			)}
		</ScrollArea>
	);
};

export default DashboardJobsByLocationsChart;
