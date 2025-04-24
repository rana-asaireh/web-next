'use client';

import {DIRECTIONS} from '@/core/constants/general';
import {LANGUAGES} from '@/core/models/core.type';
import JbBarChart from '@/core/ui/components/jb-bar-chart/jb-bar-chart';
import {getDirection} from '@/core/utils/general';
import {Direction, ScrollArea} from '@mantine/core';
import {useLocale} from 'next-intl';
import {infoColorsArray} from '@core/ui/theme/constants';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {IDashboardByLocations} from '@dashboard/_lib/models/dashboard-jobs-by-locations.interface';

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

	const locale = useLocale() as LANGUAGES;
	const direction = getDirection({locale}) as Direction;
	const data =
		direction === DIRECTIONS.LTR ? chartData : chartData?.toReversed();

	return (
		<ScrollArea h={355} type="auto" my="md" py="lg">
			{chartData && (
				<JbBarChart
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
				></JbBarChart>
			)}
		</ScrollArea>
	);
};

export default DashboardJobsByLocationsChart;
