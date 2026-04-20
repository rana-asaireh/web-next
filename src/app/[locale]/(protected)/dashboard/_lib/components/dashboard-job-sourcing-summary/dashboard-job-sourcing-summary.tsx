import React, {useMemo} from 'react';
import {Grid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useDashboardJobSources} from '@dashboard/_lib/hooks/use-dashboard-job-sources';
import DashboardSourceCard from './dashboard-source-card';
import {DEFAULT_JOB_SOURCES} from '@dashboard/_lib/constants/dashboard-job-sourcing.constants';
import {getJobSourceIcon, resolveSourceLabel} from '@dashboard/_lib/utils/dashboard-job-sourcing';
import {IJobSourceEnriched} from '@dashboard/_lib/models/dashboard-job-sources.interface';

const DashboardJobSourcingSummary = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {jobSourcesData, isLoading} = useDashboardJobSources();

	const enrichedSources: IJobSourceEnriched[] = useMemo(() => {
		const apiDocs = jobSourcesData?.docs || [];

		if (apiDocs.length === 0 && !isLoading) {
			return DEFAULT_JOB_SOURCES.map((defaultSource) => ({
				source: defaultSource.source,
				count: 0,
				icon: defaultSource.icon,
				color: defaultSource.color
			}));
		}

		return apiDocs.map((doc) => ({
			source: doc.source,
			count: doc.count,
			icon: getJobSourceIcon({source: doc.source}),
			color:
				DEFAULT_JOB_SOURCES.find((defaultSource) => defaultSource.source === doc.source.toLowerCase())?.color ||
				'blue'
		}));
	}, [jobSourcesData, isLoading]);

	return (
		<Grid gutter="md" mt="md">
			{enrichedSources.map((enrichedSource, index) => (
				<Grid.Col key={index} span={{base: 12, sm: 6, md: 4}}>
					<DashboardSourceCard
						source={resolveSourceLabel({source: enrichedSource.source, t})}
						count={enrichedSource.count}
						Icon={enrichedSource.icon}
						color={enrichedSource.color}
						isLoading={isLoading}
					/>
				</Grid.Col>
			))}
		</Grid>
	);
};

export default DashboardJobSourcingSummary;
