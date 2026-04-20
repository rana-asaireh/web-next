'use client';

import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import DashboardJobsByLocationsHeader from './dashboard-jobs-by-locations-header';
import DashboardJobsByLocationsFilterBy from './dashboard-jobs-by-locations-filter-by';
import DashboardJobsByLocationsChart from './dashboard-jobs-by-locations-chart';
import {Card, Flex, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import DashboardBarChartSkeleton from '@dashboard/_lib/components/dashboard-skeletons/dashboard-bar-chart-skeleton';
import {useDashboardJobsByLocations} from '@dashboard/_lib/hooks/use-dashboard-jobs-by-locations';
import {KbNoResult} from '@bloovo/web-core/ui';

const DashboardJobsByLocations = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {jobsByLocationData, isLoading, isFilterByCountry} = useDashboardJobsByLocations();

	return (
		<DashboardPrimarySectionCardWrapper headerChildren={<DashboardJobsByLocationsHeader isLoading={isLoading} />}>
			<Card.Section withBorder inheritPadding py="md">
				<DashboardJobsByLocationsFilterBy
					isFilterByCountry={isFilterByCountry}
					total={
						jobsByLocationData?.jobs_by_country_total_count ||
						(typeof jobsByLocationData?.total === 'object'
							? jobsByLocationData?.total?.value
							: jobsByLocationData?.total) ||
						0
					}
					t={t}
					isLoading={isLoading}
				/>
				{isLoading && (
					<Stack mt="lg">
						<DashboardBarChartSkeleton />
					</Stack>
				)}
				{!isLoading &&
				jobsByLocationData &&
				(jobsByLocationData?.jobs_by_country_total_count ||
					(typeof jobsByLocationData?.total === 'object'
						? jobsByLocationData?.total?.value
						: jobsByLocationData?.total)) ? (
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
