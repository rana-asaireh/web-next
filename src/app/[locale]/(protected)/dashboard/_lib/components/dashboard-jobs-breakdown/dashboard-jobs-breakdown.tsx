'use client';

import React, {useState} from 'react';
import {Card, Grid, GridCol, Text, Stack, Title, Skeleton} from '@mantine/core';
import DashboardIconInfoCard from '@locale/dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {IconBriefcase} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {formatNumber} from '@bloovo/web-core/utils';
import {useDashboardJobDetails} from '@locale/dashboard/_lib/components/dashboard-job-details/hooks/use-dashboard-job-details';
import DashboardAnalyticsModal from '@locale/dashboard/_lib/components/dashboard-analytics-modal/dashboard-analytics-modal';
import {jobDetailsSchema} from '@dashboard/_lib/utils/analytics-modal-schemas/job-details-schema';
import {
	DASHBOARD_JOB_STATUS,
	DASHBOARD_JOB_SECTIONS
} from '@dashboard/_lib/constants/dashboard-analytics-modal.constants';

const DashboardJobsBreakdown = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {data, isLoading} = useDashboardJobDetails();
	const [modalOpen, setModalOpen] = useState(false);

	const total = data?.job_analysis?.total;

	return (
		<Stack gap="md" h="100%">
			<Card bg="primary.1" p="md" bdrs="lg" style={{cursor: 'pointer'}} onClick={() => setModalOpen(true)}>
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
			<Grid py="md" gutter="lg" breakpoints={{xs: '100px', sm: '200px', md: '300px', lg: '400px', xl: '500px'}}>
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
						colorIcon="orange.9"
						bgIcon="orange.1"
						isLoading={isLoading}
					/>
				</GridCol>
				<GridCol span={{lg: 6}}>
					<DashboardIconInfoCard
						title={t('jobs_on_cancelled')}
						value={total?.cancelled_count?.toString()}
						Icon={IconBriefcase}
						colorIcon="orange.9"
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

			<DashboardAnalyticsModal
				schema={jobDetailsSchema}
				params={{
					jobStatus: DASHBOARD_JOB_STATUS.PUBLISHED,
					jobSection: DASHBOARD_JOB_SECTIONS.JOB_VACANCY_STATS,
					title: t('published_jobs_breakdown')
				}}
				opened={modalOpen}
				onClose={() => setModalOpen(false)}
			/>
		</Stack>
	);
};

export default DashboardJobsBreakdown;
