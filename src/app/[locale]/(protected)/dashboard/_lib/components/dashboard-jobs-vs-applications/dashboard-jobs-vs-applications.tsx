'use client';

import React from 'react';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import {CardSection, Divider, Flex, Grid, GridCol, Group, ScrollArea, Stack, Text, useDirection} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {getApplicationsStatsLegends} from '@dashboard/_lib/utils/dashboard-jobs-vs-applications';
import DashboardFilterApplication from '@dashboard/_lib/components/dashboard-filter-application/dashboard-filter-application';
import {getApplicationsStatsSchema} from '@dashboard/_lib/utils/dashboard-jobs-vs-applications-schema';
import useDashboardJobsVsApplications from '@dashboard/_lib/components/dashboard-jobs-vs-applications/hooks/use-dashboard-jobs-vs-applications';
import DashboardBarChartSkeleton from '@dashboard/_lib/components/dashboard-skeletons/dashboard-bar-chart-skeleton';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {DIRECTIONS} from '@bloovo/web-core/constants';
import {KbBarChart, KbLegend, KbNoResult, KbStatisticCard} from '@bloovo/web-core/ui';

const DashboardJobsVsApplications = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {orientationDivider, applicationsStatsData, jobsVsApplicationsHeaderInputData, isLoading, getChartData} =
		useDashboardJobsVsApplications();
	const applicationsStatsSchema = getApplicationsStatsSchema({
		t,
		applicationsStatsData
	});
	const legends = getApplicationsStatsLegends({t});
	const chartData = getChartData(applicationsStatsData?.stats || []);
	const {dir: direction} = useDirection();
	const data = direction === DIRECTIONS.LTR ? chartData : chartData?.reverse();

	return (
		<DashboardPrimarySectionCardWrapper
			headerChildren={
				<Flex align={{md: 'center'}} justify={{base: 'flex-start', md: 'space-between'}}>
					<Text fw="bold" c="dark.9" miw={200}>
						{t('jobs_vs_applications')}
					</Text>
					<DashboardFilterApplication
						isLoading={isLoading}
						defaultInputData={jobsVsApplicationsHeaderInputData}
					/>
				</Flex>
			}
		>
			<CardSection withBorder>
				<Grid>
					<GridCol span={{md: 6, lg: 7}} ps="lg" pe="md">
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
										<ScrollArea h={200} type="auto" offsetScrollbars scrollbarSize={6}>
											<KbBarChart
												withBarValueLabel
												barProps={{
													radius: [4, 4, 0, 0],
													barSize: 30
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
														color: 'primary'
													},
													{
														name: 'applications',
														label: t('applications'),
														color: 'primary.3'
													}
												]}
												dataKey={'applicationsVsJobs'}
												h={200}
												withYAxis={false}
												gridAxis="none"
												xAxisProps={{
													tick: {
														fill: LAYOUT_COLORS.HEADING,
														fontSize: 12
													}
												}}
											></KbBarChart>
										</ScrollArea>
										<Group justify="center" mt="xl">
											{legends?.map(({label, backgroundColor}) => {
												return (
													<KbLegend key={label} label={label} background={backgroundColor} />
												);
											})}
										</Group>
									</>
								) : (
									<KbNoResult label={t('no_available_data')} />
								))}
							{isLoading && <DashboardBarChartSkeleton />}
						</Stack>
					</GridCol>
					<GridCol span={{md: 6, lg: 5}} mx={0}>
						<Flex h="100%" direction={{base: 'column', md: 'row'}}>
							<Divider orientation={orientationDivider} h="100%" w={{base: '100%', md: 'auto'}} />
							<Grid grow p="md">
								{applicationsStatsSchema?.map(({label, value, isCenter}) => (
									<GridCol span={{md: isCenter ? 12 : 6}} key={label}>
										<KbStatisticCard
											value={value}
											label={label}
											isCenter={isCenter}
											isLoading={isLoading}
											bgInfoCard="primary.1"
											valueColor="dark.9"
										></KbStatisticCard>
									</GridCol>
								))}
							</Grid>
						</Flex>
					</GridCol>
				</Grid>
			</CardSection>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardJobsVsApplications;
