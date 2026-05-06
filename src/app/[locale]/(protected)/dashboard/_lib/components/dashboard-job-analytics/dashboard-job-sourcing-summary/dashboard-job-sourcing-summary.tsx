import React, {useMemo} from 'react';
import {Grid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useDashboardJobSources} from '@dashboard/_lib/hooks/use-dashboard-job-sources';
import DashboardSourceCard from './dashboard-source-card';
import {buildEnrichedJobSources, resolveSourceLabel} from '@dashboard/_lib/utils/dashboard-job-sourcing';

const DashboardJobSourcingSummary = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {jobSourcesData, isLoading} = useDashboardJobSources();
	const enrichedSources = useMemo(
		() => buildEnrichedJobSources({jobSourcesData, isLoading}),
		[jobSourcesData, isLoading]
	);

	return (
		<Grid>
			{enrichedSources.map((enrichedSource, index) => (
				<Grid.Col key={index} span={{base: 12, sm: 6, md: 4}}>
					<DashboardSourceCard
						source={resolveSourceLabel({source: enrichedSource.source, t})}
						count={enrichedSource.count}
						icon={enrichedSource.icon}
						color={enrichedSource.color}
						isLoading={isLoading}
					/>
				</Grid.Col>
			))}
		</Grid>
	);
};

export default DashboardJobSourcingSummary;
