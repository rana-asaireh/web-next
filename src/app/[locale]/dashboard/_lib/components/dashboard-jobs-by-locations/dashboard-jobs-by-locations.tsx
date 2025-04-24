'use client';

import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import DashboardJobsByLocationsHeader from './dashboard-jobs-by-locations-header';
import DashboardJobsByLocationsFilterBy from './dashboard-jobs-by-locations-filter-by';
import DashboardJobsByLocationsChart from './dashboard-jobs-by-locations-chart';
import {CardSection, Flex, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import DashboardBarChartSkeleton from '@dashboard/_lib/components/dashboard-skeletons/dashboard-bar-chart-skeleton';
import {useDashboardJobsByLocations} from './hooks/use-dashboard-jobs-by-locations';
import JbNoResult from '@/core/ui/components/jb-no-result-found/jb-no-result';

const DashboardJobsByLocations = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {jobsByLocationData, isLoading, isFilterByCountry} =
		useDashboardJobsByLocations();

	return (
		<DashboardPrimarySectionCardWrapper
			headerChildren={
				<DashboardJobsByLocationsHeader isLoading={isLoading} t={t} />
			}
		>
			<CardSection withBorder inheritPadding py="md">
				<DashboardJobsByLocationsFilterBy
					isFilterByCountry={isFilterByCountry}
					total={jobsByLocationData?.total || 0}
					t={t}
					isLoading={isLoading}
				/>
				{isLoading && (
					<Stack mt="lg">
						<DashboardBarChartSkeleton />
					</Stack>
				)}
				{!isLoading && !!jobsByLocationData?.total && (
					<DashboardJobsByLocationsChart
						isFilterByCountry={isFilterByCountry}
						jobsByLocationData={jobsByLocationData}
						t={t}
					/>
				)}
				{!isLoading && !jobsByLocationData?.total && (
					<Flex justify="center" align="center" mih={200}>
						<JbNoResult label={t('no_data_available')} />
					</Flex>
				)}
			</CardSection>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardJobsByLocations;
