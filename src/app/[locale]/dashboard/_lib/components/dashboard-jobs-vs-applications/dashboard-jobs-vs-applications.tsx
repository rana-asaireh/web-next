'use client';

import React from 'react';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import {
	CardSection,
	Direction,
	Divider,
	Flex,
	Grid,
	GridCol,
	Group,
	ScrollArea,
	Stack,
	Text
} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {
	getApplicationsStatsChartData,
	getApplicationsStatsLegends
} from '@dashboard/_lib/utils/dashboard-jobs-vs-applications';
import JbStatisticCard from '@core/ui/components/jb-statistic-card/jb-statistic-card';
import {infoColorsArray} from '@core/ui/theme/constants';
import JbBarChart from '@core/ui/components/jb-bar-chart/jb-bar-chart';
import JbLegend from '@core/ui/components/jb-legend/jb-legend';
import {useFormContext} from 'react-hook-form';
import DashboardFilterByTimePeriod from '@dashboard/_lib/components/dashboard-filter-by-time-period/dashboard-filter-by-time-period';
import {getApplicationsStatsSchema} from '@dashboard/_lib/utils/dashboard-jobs-vs-applications-schema';
import useDashboardJobsVsApplications from '@dashboard/_lib/components/dashboard-jobs-vs-applications/hooks/use-dashboard-jobs-vs-applications';
import DashboardBarChartSkeleton from '@dashboard/_lib/components/dashboard-skeletons/dashboard-bar-chart-skeleton';
import JbNoResult from '@core/ui/components/jb-no-result-found/jb-no-result';
import {LANGUAGES} from '@/core/models/core.type';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {DashboardFilterByTimePeriodInputKeyType} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import {getDirection} from '@/core/utils/general';
import {DIRECTIONS} from '@/core/constants/general';

const DashboardJobsVsApplications = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {watch} = useFormContext<IDashboardFormData>();
	const {
		orientationDivider,
		applicationsStatsData,
		jobsVsApplicationsHeaderInputData,
		isLoading
	} = useDashboardJobsVsApplications({watch});
	const applicationsStatsSchema = getApplicationsStatsSchema({
		t,
		applicationsStatsData
	});
	const legends = getApplicationsStatsLegends({t});
	const chartData =
		getApplicationsStatsChartData({
			chartsData: applicationsStatsData?.stats
		}) || [];
	const locale = useLocale() as LANGUAGES;
	const direction = getDirection({locale}) as Direction;
	const data =
		direction === DIRECTIONS.LTR ? chartData : chartData?.reverse();

	return (
		<DashboardPrimarySectionCardWrapper
			headerChildren={
				<Grid align="center" justify="space-between">
					<GridCol span={{md: 2}}>
						<Text fw={500}>{t('jobs_vs_applications')}</Text>
					</GridCol>
					<GridCol span="auto">
						<DashboardFilterByTimePeriod
							isLoading={isLoading}
							defaultInputData={jobsVsApplicationsHeaderInputData}
							inputKey={
								DashboardFilterByTimePeriodInputKeyType.Application
							}
						/>
					</GridCol>
				</Grid>
			}
		>
			<CardSection withBorder>
				<Grid>
					<GridCol span={{md: 6, lg: 8}} ps="lg" pe="md">
						<Stack
							gap="sm"
							mt={{
								md: !isLoading && !chartData?.length ? 0 : 'xl'
							}}
							mb="md"
							pt="sm"
							h="100%"
						>
							{!isLoading &&
								(chartData?.length ? (
									<>
										<ScrollArea h={329} type="auto">
											<JbBarChart
												barProps={{
													radius: [4, 4, 0, 0]
												}}
												tooltipProps={{
													wrapperStyle: {
														direction,
														right: '0px',
														maxWidth: 150
													}
												}}
												data={data}
												w={chartData?.length * 100 + 20}
												series={[
													{
														name: 'jobs',
														label: t('jobs'),
														color: infoColorsArray[5]
													},
													{
														name: 'applications',
														label: t(
															'applications'
														),
														color: infoColorsArray[1]
													}
												]}
												dataKey={'applicationsVsJobs'}
												h={319}
												withYAxis={false}
											></JbBarChart>
										</ScrollArea>
										<Group justify="center">
											{legends?.map(
												({label, backgroundColor}) => {
													return (
														<JbLegend
															key={label}
															label={label}
															background={
																backgroundColor
															}
														/>
													);
												}
											)}
										</Group>
									</>
								) : (
									<JbNoResult
										label={t('no_available_data')}
									/>
								))}
							{isLoading && <DashboardBarChartSkeleton />}
						</Stack>
					</GridCol>
					<GridCol span={{md: 6, lg: 4}} mx={0}>
						<Flex h="100%" direction={{base: 'column', md: 'row'}}>
							<Divider
								orientation={orientationDivider}
								h="100%"
								w={{base: '100%', md: 'auto'}}
							/>
							<Grid grow p="md">
								{applicationsStatsSchema?.map(
									({label, value, isCenter}) => (
										<GridCol span={{md: 6}} key={label}>
											<JbStatisticCard
												value={value}
												label={label}
												isCenter={isCenter}
												isLoading={isLoading}
											></JbStatisticCard>
										</GridCol>
									)
								)}
							</Grid>
						</Flex>
					</GridCol>
				</Grid>
			</CardSection>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardJobsVsApplications;
