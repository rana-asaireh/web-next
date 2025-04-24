import React, {ReactNode} from 'react';
import {Grid, GridCol, Progress, Skeleton, Stack} from '@mantine/core';
import useDashboardProgressWithLegend from '@locale/dashboard/_lib/components/dashboard-progress-with-legend/hooks/use-dashboard-progress-with-legned';
import classes from './styles/dashboard.progress-with-legend.module.css';
import {useTranslations} from 'next-intl';
import DashboardProgressLegendSkeleton from '@locale/dashboard/_lib/components/dashboard-progress-with-legend/dashboard-progress-legend-skeleton/dashboard-progress-legend-skeleton';
import JbLegend from '@core/ui/components/jb-legend/jb-legend';

const DashboardProgressWithLegend = ({
	values,
	legendLabels,
	isLoading
}: {
	values?: Readonly<number[]>;
	legendLabels: Readonly<string>[];
	isLoading: boolean;
}): ReactNode => {
	const {getDashboardProgressWidth, sectionAndLabelColor} =
		useDashboardProgressWithLegend({values: values});
	const t = useTranslations('dashboard');

	return (
		<Stack>
			{!isLoading && (
				<Progress.Root size="1.625rem">
					{values?.map((value, index) => {
						return (
							<Progress.Section
								key={index}
								value={getDashboardProgressWidth({value})}
								color={sectionAndLabelColor[index].sectionColor}
								className={classes.progressSection}
							>
								<Progress.Label
									c={sectionAndLabelColor[index].labelColor}
									fw="normal"
								>
									{value}
								</Progress.Label>
							</Progress.Section>
						);
					})}
				</Progress.Root>
			)}
			{isLoading && <Skeleton height="20px" width="100%" />}
			<Grid
				type="container"
				breakpoints={{
					xs: '100px',
					sm: '200px',
					md: '300px',
					lg: '400px',
					xl: '500px'
				}}
			>
				{isLoading && <DashboardProgressLegendSkeleton />}

				{!isLoading &&
					legendLabels?.map((label, index) => {
						const legendBackgroundColor =
							sectionAndLabelColor[index].sectionColor;

						const labelItemDays = t('item_days', {item: label});

						return (
							<GridCol key={labelItemDays} span={{md: 6, xl: 3}}>
								<JbLegend
									label={labelItemDays}
									background={legendBackgroundColor}
								></JbLegend>
							</GridCol>
						);
					})}
			</Grid>
		</Stack>
	);
};

export default DashboardProgressWithLegend;
