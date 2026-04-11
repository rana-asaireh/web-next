import {ReactNode} from 'react';
import {Box} from '@mantine/core';
import DashboardProgressWithLegend from '@locale/dashboard/_lib/components/dashboard-progress-with-legend/dashboard-progress-with-legend';
import {useTranslations} from 'next-intl';
import {KbStatisticCard} from '@bloovo/web-core/ui';
import {formatNumber} from '@bloovo/web-core/utils';
import {ACTIVE_JOBS_AGEING_LEGEND_LABELS} from '@locale/dashboard/_lib/constants/constants';
import {getDashboardActiveJobsAgeingValues} from '@locale/dashboard/_lib/utils/dashboard-active-jobs-ageing';
import {useDashboardJobDetails} from '@locale/dashboard/_lib/components/dashboard-job-details/hooks/use-dashboard-job-details';

const DashboardActiveJobsAgeing = (): ReactNode => {
	const t = useTranslations('dashboard');
	const {data, isLoading} = useDashboardJobDetails();

	const activeJobsAgeing = data?.active_jobs_ageing;
	const values = getDashboardActiveJobsAgeingValues({activeJobsAgeing});

	return (
		<>
			<Box mb="md">
				<KbStatisticCard
					value={formatNumber({
						value: data?.job_analysis?.total?.active_count
					})}
					label={t('no_of_active_jobs')}
					isLoading={isLoading}
					bgInfoCard="primary.1"
					valueColor="dark.9"
				></KbStatisticCard>
			</Box>

			<Box py="md">
				<DashboardProgressWithLegend
					values={values}
					legendLabels={ACTIVE_JOBS_AGEING_LEGEND_LABELS}
					isLoading={isLoading}
				></DashboardProgressWithLegend>
			</Box>
		</>
	);
};

export default DashboardActiveJobsAgeing;
