'use client';

import {ReactNode} from 'react';
import DashboardHiringStatusSection from './dashboard-hiring-status-section';
import DashboardAnalyticsModal from '@dashboard/_lib/components/dashboard-job-analytics/dashboard-analytics-modal/dashboard-analytics-modal';
import {useDashboardHiringStatusState} from '@dashboard/_lib/hooks/dashboard-hiring-status/use-dashboard-hiring-status-state';
import {useTranslations} from 'next-intl';
import {IDashboardHiringStatusProps} from '@dashboard/_lib/models/dashboard-hiring-status.interface';

const DashboardHiringStatus = ({type = 'all'}: IDashboardHiringStatusProps): ReactNode => {
	const t = useTranslations('dashboard');
	const {
		hiringBuckets,
		lastStageBuckets,
		isHiringLoading,
		isLastStageLoading,
		modalState,
		closeModal,
		handleBucketClick,
		locale
	} = useDashboardHiringStatusState();

	const isCurrent = type === 'all' || type === 'current';
	const isLast = type === 'all' || type === 'last';

	return (
		<>
			{isCurrent && (
				<DashboardHiringStatusSection
					title={t('current_hiring_status')}
					fieldName="hiring_status_stage_template"
					buckets={hiringBuckets}
					isLoading={isHiringLoading}
					locale={locale}
					noResultsLabel={t('no_results_found')}
					stageTemplatePlaceholder={t('select')}
					onBucketClick={(bucket) => handleBucketClick(bucket, 'current')}
				/>
			)}

			{isLast && (
				<DashboardHiringStatusSection
					title={t('last_stage_status')}
					fieldName="last_stage_status_template"
					buckets={lastStageBuckets}
					isLoading={isLastStageLoading}
					locale={locale}
					noResultsLabel={t('no_results_found')}
					stageTemplatePlaceholder={t('select')}
					onBucketClick={(bucket) => handleBucketClick(bucket, 'last')}
				/>
			)}

			<DashboardAnalyticsModal
				schema={modalState?.schema ?? null}
				params={modalState?.params ?? {}}
				opened={!!modalState}
				onClose={closeModal}
			/>
		</>
	);
};

export default DashboardHiringStatus;
