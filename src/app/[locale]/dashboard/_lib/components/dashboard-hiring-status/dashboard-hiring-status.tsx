'use client';

import React from 'react';
import {Stack} from '@mantine/core';
import {useTranslations, useLocale} from 'next-intl';
import {useDashboardHiringStatus} from './hooks/use-dashboard-hiring-status';
import {useDashboardLastStageStatus} from '../dashboard-last-stage-status/hooks/use-dashboard-last-stage-status';
import DashboardHiringStatusSection from './dashboard-hiring-status-section';

const DashboardHiringStatus = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale();

	const {hiringStatusData, isLoading: isHiringLoading} = useDashboardHiringStatus();
	const {lastStageStatusData, isLoading: isLastStageLoading} = useDashboardLastStageStatus();

	const hiringBuckets = hiringStatusData?.stages?.current_stage?.buckets || [];
	const lastStageBuckets = lastStageStatusData?.stages?.last_stage_counts?.buckets || [];

	return (
		<Stack gap="md">
			<DashboardHiringStatusSection
				title={t('current_hiring_status')}
				fieldName="hiring_status_stage_template"
				buckets={hiringBuckets}
				isLoading={isHiringLoading}
				locale={locale}
				noResultsLabel={t('no_results_found')}
				stageTemplatePlaceholder={t('stage_template')}
			/>
			<DashboardHiringStatusSection
				title={t('last_stage_status')}
				fieldName="last_stage_status_template"
				buckets={lastStageBuckets}
				isLoading={isLastStageLoading}
				locale={locale}
				noResultsLabel={t('no_results_found')}
				stageTemplatePlaceholder={t('stage_template')}
			/>
		</Stack>
	);
};

export default DashboardHiringStatus;
