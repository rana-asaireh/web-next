import React, {ReactNode} from 'react';
import {Card, Grid, GridCol} from '@mantine/core';
import DashboardIconInfoCard from '@locale/dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {IconBriefcase} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@locale/dashboard/_lib/constants/api';
import {IDashboardJobBreakdown} from '@locale/dashboard/_lib/models/dashboard-jobs-breakdown.interface';
import {useSearchParams} from 'next/navigation';
import {formatNumber} from '@bloovo/web-core/utils';
import {Text, Stack, Title, Skeleton} from '@mantine/core';

const DashboardJobsBreakdown = (): ReactNode => {
	const t = useTranslations('dashboard');
	const searchParams = useSearchParams();
	const queryString = new URLSearchParams(Array.from(searchParams?.entries()))?.toString();
	const {data, isLoading} = useKbFetch<IDashboardJobBreakdown>({
		url: `${API_LINKS.JOBS_BREAKDOWN}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	const total = data?.job_analysis?.total;

	return (
		<Stack gap="md" h="100%">
			<Card bg="primary.1" p="md" bdrs="lg">
				<Stack gap={0}>
					<Title order={2} fw="normal" c="dark.9">
						{isLoading ? (
							<Skeleton h={32} w="100%" mb="sm" />
						) : (
							formatNumber({value: data?.total_published_jobs})
						)}
					</Title>
					<Text size="sm" fw="bold" c="dark.9">
						{t('no_of_published_jobs')}
					</Text>
				</Stack>
			</Card>
			<Grid
				py="md"
				gutter="lg"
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
						title={t('active_jobs')}
						value={total?.active_count?.toString()}
						Icon={IconBriefcase}
						colorIcon="green.6"
						bgIcon="green.1"
						isLoading={isLoading}
					/>
				</GridCol>
				<GridCol span={{lg: 6}}>
					<DashboardIconInfoCard
						title={t('expired_jobs_v1')}
						value={total?.expired_count?.toString()}
						Icon={IconBriefcase}
						colorIcon="red.6"
						bgIcon="red.1"
						isLoading={isLoading}
					/>
				</GridCol>
				<GridCol span={{lg: 6}}>
					<DashboardIconInfoCard
						title={t('jobs_on_hold_v1')}
						value={total?.on_hold_count?.toString()}
						Icon={IconBriefcase}
						colorIcon="orange.9" // SUBDUED GOLD
						bgIcon="orange.1"
						isLoading={isLoading}
					/>
				</GridCol>
				<GridCol span={{lg: 6}}>
					<DashboardIconInfoCard
						title={t('jobs_on_cancelled')}
						value={total?.cancelled_count?.toString()}
						Icon={IconBriefcase}
						colorIcon="orange.9" // SUBDUED GOLD
						bgIcon="orange.1"
						isLoading={isLoading}
					/>
				</GridCol>
				<GridCol span={{lg: 6}}>
					<DashboardIconInfoCard
						title={t('closed_jobs')}
						value={total?.closed_count?.toString()}
						Icon={IconBriefcase}
						colorIcon="red.4"
						bgIcon="red.1"
						isLoading={isLoading}
					/>
				</GridCol>
			</Grid>
		</Stack>
	);
};

export default DashboardJobsBreakdown;
