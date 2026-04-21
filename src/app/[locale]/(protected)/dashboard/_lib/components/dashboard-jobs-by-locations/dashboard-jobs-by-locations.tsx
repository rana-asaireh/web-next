'use client';

import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import DashboardJobsByLocationsFilterBy from './dashboard-jobs-by-locations-filter-by';
import DashboardJobsByLocationsChart from './dashboard-jobs-by-locations-chart';
import {Card, Flex, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import DashboardBarChartSkeleton from '@dashboard/_lib/components/dashboard-skeletons/dashboard-bar-chart-skeleton';
import {useDashboardJobsByLocations} from '@dashboard/_lib/hooks/use-dashboard-jobs-by-locations';
import {KbNoResult} from '@bloovo/web-core/ui';
import DashboardFilterLocation from '@dashboard/_lib/components/dashboard-filter-location/dashboard-filter-location';

const DashboardJobsByLocations = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {jobsByLocationData, isLoading, isFilterByCountry, jobsByLocationsHeaderInputData} =
		useDashboardJobsByLocations();
	const {jobs_by_country_total_count, total} = jobsByLocationData ?? {};
	const totalCount = jobs_by_country_total_count ?? (typeof total === 'object' ? total?.value : total) ?? 0;

	return (
		<DashboardPrimarySectionCardWrapper
			headerChildren={
				<DashboardFilterLocation
					isLoading={isLoading}
					defaultInputData={jobsByLocationsHeaderInputData ?? {}}
				/>
			}
		>
			<Card.Section withBorder inheritPadding py="md">
				<DashboardJobsByLocationsFilterBy
					isFilterByCountry={isFilterByCountry}
					total={totalCount}
					t={t}
					isLoading={isLoading}
				/>
				{isLoading && (
					<Stack mt="lg">
						<DashboardBarChartSkeleton />
					</Stack>
				)}
				{!isLoading && jobsByLocationData && totalCount ? (
					<DashboardJobsByLocationsChart
						isFilterByCountry={isFilterByCountry}
						jobsByLocationData={jobsByLocationData}
						t={t}
					/>
				) : (
					!isLoading && (
						<Flex justify="center" align="center" mih={200}>
							<KbNoResult label={t('no_data_available')} />
						</Flex>
					)
				)}
			</Card.Section>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardJobsByLocations;
