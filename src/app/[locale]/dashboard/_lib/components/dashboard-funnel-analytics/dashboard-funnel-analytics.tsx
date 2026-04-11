'use client';

import React from 'react';
import {Box, Flex, Group, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useDashboardFunnelAnalytics} from './hooks/use-dashboard-funnel-analytics';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getDashboardFunnelAnalyticsTemplateSchema} from '@dashboard/_lib/utils/dashboard-funnel-analytics-schema';
import DashboardFunnelSubCard from './dashboard-funnel-sub-card';
import DashboardFunnelBarsSection from './dashboard-funnel-bars-section';
import DashboardFunnelProcessSection from './dashboard-funnel-process-section';
import DashboardFunnelMetricsSection from './dashboard-funnel-metrics-section';

const DashboardFunnelAnalytics = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {funnelData, processData, isLoading} = useDashboardFunnelAnalytics();
	const templateSchema = getDashboardFunnelAnalyticsTemplateSchema({placeholder: t('stage_template')});

	return (
		<Stack gap="sm">
			<Group justify="space-between" align="center" wrap="nowrap" px={4}>
				<Title order={5} fw="500" c="primary" tt="uppercase">
					{t('funnel_analytics')}
				</Title>
				<Box w={220}>
					<KbInputsRenderer inputSchema={templateSchema} />
				</Box>
			</Group>

			<Flex gap="md" align="stretch" direction={{base: 'column', md: 'row'}}>
				<DashboardFunnelSubCard title={t('recruitment_funnel')}>
					<DashboardFunnelBarsSection
						funnelData={funnelData}
						isLoading={isLoading}
						noDataLabel={t('no_statistics_available')}
					/>
				</DashboardFunnelSubCard>

				<DashboardFunnelSubCard title={t('length_of_recruitment_process')}>
					<DashboardFunnelProcessSection
						processData={processData}
						isLoading={isLoading}
						noDataLabel={t('no_results_found')}
					/>
				</DashboardFunnelSubCard>

				<DashboardFunnelSubCard title={t('recruitment_metrics')}>
					<DashboardFunnelMetricsSection
						funnelData={funnelData}
						isLoading={isLoading}
						noDataLabel={t('no_results_found')}
					/>
				</DashboardFunnelSubCard>
			</Flex>
		</Stack>
	);
};

export default DashboardFunnelAnalytics;
