import React, {useMemo} from 'react';
import {Grid, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useDashboardJobSources} from './hooks/use-dashboard-job-sources';
import DashboardSourceCard from './dashboard-source-card';
import {DEFAULT_JOB_SOURCES} from '@dashboard/_lib/constants/dashboard-job-sourcing.constants';
import {getJobSourceIcon} from '@dashboard/_lib/utils/dashboard-job-sourcing';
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
			color: DEFAULT_JOB_SOURCES.find((s) => s.source === doc.source.toLowerCase())?.color || 'blue'
		}));
	}, [jobSourcesData, isLoading]);

	const resolveSourceLabel = (source: string): string => {
		const translationKey = `job_sourcing.${source.toLowerCase()}`;
		const translated = t(translationKey);

		return translated !== translationKey ? translated : source;
	};

	return (
		<Grid gutter="md" mt="md">
			{enrichedSources.map((enrichedSource, index) => (
				<GridCol key={index} span={{base: 12, sm: 6, md: 4}}>
					<DashboardSourceCard
						source={resolveSourceLabel(enrichedSource.source)}
						count={enrichedSource.count}
						Icon={enrichedSource.icon}
						color={enrichedSource.color}
						isLoading={isLoading}
					/>
				</GridCol>
			))}
		</Grid>
	);
};

export default DashboardJobSourcingSummary;
