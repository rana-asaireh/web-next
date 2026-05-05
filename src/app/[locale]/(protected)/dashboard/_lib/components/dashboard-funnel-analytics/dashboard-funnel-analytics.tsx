'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {useDashboardFunnelAnalytics} from '@dashboard/_lib/hooks/use-dashboard-funnel-analytics';
import DashboardFunnelSubCard from './dashboard-funnel-sub-card';
import DashboardFunnelBarsSection from './dashboard-funnel-bars-section';
import DashboardFunnelProcessSection from './dashboard-funnel-process-section';
import DashboardFunnelMetricsSection from './dashboard-funnel-metrics-section';
import {FunnelAnalyticsType} from '@dashboard/_lib/models/dashboard.type';

const DashboardFunnelAnalytics = ({type}: {type: FunnelAnalyticsType}): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {funnelData, processData, isLoading} = useDashboardFunnelAnalytics();

	const contentMap: Record<FunnelAnalyticsType, React.ReactNode> = {
		funnel: (
			<DashboardFunnelSubCard title={t('recruitment_funnel')}>
				<DashboardFunnelBarsSection
					funnelData={funnelData}
					isLoading={isLoading}
					noDataLabel={t('no_statistics_available')}
				/>
			</DashboardFunnelSubCard>
		),
		process: (
			<DashboardFunnelSubCard title={t('length_of_recruitment_process')}>
				<DashboardFunnelProcessSection
					processData={processData}
					isLoading={isLoading}
					noDataLabel={t('no_results_found')}
				/>
			</DashboardFunnelSubCard>
		),
		metrics: (
			<DashboardFunnelSubCard title={t('recruitment_metrics')}>
				<DashboardFunnelMetricsSection
					funnelData={funnelData}
					isLoading={isLoading}
					noDataLabel={t('no_results_found')}
				/>
			</DashboardFunnelSubCard>
		)
	};

	return contentMap[type];
};

export default DashboardFunnelAnalytics;
