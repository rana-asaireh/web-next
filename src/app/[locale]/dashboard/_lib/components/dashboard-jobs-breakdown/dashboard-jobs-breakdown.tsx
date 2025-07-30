import React, {ReactNode} from 'react';
import {Box, Grid, GridCol} from '@mantine/core';
import DashboardIconInfoCard from '@locale/dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {IconBriefcase} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@locale/dashboard/_lib/constants/api';
import {IDashboardJobBreakdown} from '@locale/dashboard/_lib/models/dashboard-jobs-breakdown.interface';
import {useSearchParams} from 'next/navigation';
import {formatNumber} from '@bloovo/web-core/utils';
import {KbStatisticCard} from '@bloovo/web-core/ui';

const DashboardJobsBreakdown = (): ReactNode => {
	const t = useTranslations('dashboard');
	const searchParams = useSearchParams();
	const queryString = new URLSearchParams(
		Array.from(searchParams?.entries())
	)?.toString();
	const {data, isLoading} = useKbFetch<IDashboardJobBreakdown>({
		url: `${API_LINKS.JOBS_BREAKDOWN}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	const jobsBreakdown = data?.jobsBreakdown;

	return (
		<>
			<Box>
				<KbStatisticCard
					value={formatNumber({value: jobsBreakdown?.allJobs})}
					label={t('no_of_jobs')}
					isLoading={isLoading}
				></KbStatisticCard>
			</Box>
			<Grid
				py="md"
				justify="space-between"
				type="container"
				breakpoints={{
					xs: '100px',
					sm: '200px',
					md: '300px',
					lg: '400px',
					xl: '500px'
				}}
			>
				<GridCol span={{lg: 6}}>
					<DashboardIconInfoCard
						title={t('published_jobs')}
						value={jobsBreakdown?.publishedJobs}
						Icon={IconBriefcase}
						colorIcon="green.6"
						bgIcon="green.1"
						isLoading={isLoading}
					/>
				</GridCol>
				<GridCol span={{lg: 6}}>
					<DashboardIconInfoCard
						title={t('expired_jobs')}
						value={jobsBreakdown?.expiredJobs}
						Icon={IconBriefcase}
						colorIcon="red.6"
						bgIcon="red.1"
						isLoading={isLoading}
					/>
				</GridCol>
			</Grid>
		</>
	);
};

export default DashboardJobsBreakdown;
