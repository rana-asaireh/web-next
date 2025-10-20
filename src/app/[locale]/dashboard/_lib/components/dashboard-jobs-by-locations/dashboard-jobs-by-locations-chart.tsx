'use client';

import {ScrollArea, useDirection} from '@mantine/core';
import {IDashboardByLocations} from '@dashboard/_lib/models/dashboard-jobs-by-locations.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {infoColorsArray} from '@bloovo/web-core/theme';
import {DIRECTIONS} from '@bloovo/web-core/constants';
import {KbBarChart} from '@bloovo/web-core/ui';

const DashboardJobsByLocationsChart = ({
	t,
	jobsByLocationData,
	isFilterByCountry
}: {
	t: ITranslateFunction;
	isFilterByCountry: boolean;
	jobsByLocationData: IDashboardByLocations;
}): React.ReactNode => {
	const chartData = isFilterByCountry
		? jobsByLocationData?.country
		: jobsByLocationData?.city;

	const {dir: direction} = useDirection();

	const data =
		direction === DIRECTIONS.LTR ? chartData : chartData?.toReversed();

	return (
		<ScrollArea h={355} type="auto" my="md" py="lg">
			{chartData && (
				<KbBarChart
					py="lg"
					tooltipProps={{
						wrapperStyle: {
							direction,
							right: '0px',
							maxWidth: 150
						}
					}}
					data={data || []}
					barProps={{
						radius: [4, 4, 0, 0],
						maxBarSize: 40
					}}
					w={chartData?.length * 100 + 20}
					withBarValueLabel
					series={[
						{
							name: 'doc_count',
							label: t('no_of_jobs_series_title'),
							color: infoColorsArray[5]
						}
					]}
					dataKey={'name'}
					h={310}
					withYAxis={false}
				></KbBarChart>
			)}
		</ScrollArea>
	);
};

export default DashboardJobsByLocationsChart;
