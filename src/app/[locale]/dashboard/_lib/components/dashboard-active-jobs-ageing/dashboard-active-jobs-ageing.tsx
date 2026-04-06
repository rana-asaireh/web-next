import React, {ReactNode} from 'react';
import {Box} from '@mantine/core';
import DashboardProgressWithLegend from '@locale/dashboard/_lib/components/dashboard-progress-with-legend/dashboard-progress-with-legend';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IDashboardJobBreakdown} from '@locale/dashboard/_lib/models/dashboard-jobs-breakdown.interface';
import {API_LINKS} from '@locale/dashboard/_lib/constants/api';
import {useSearchParams} from 'next/navigation';
import {KbStatisticCard} from '@bloovo/web-core/ui';
import {formatNumber} from '@bloovo/web-core/utils';
import {ACTIVE_JOBS_AGEING_LEGEND_LABELS} from '@locale/dashboard/_lib/constants/constants';
import {getDashboardActiveJobsAgeingValues} from '@locale/dashboard/_lib/utils/dashboard-active-jobs-ageing';

const DashboardActiveJobsAgeing = (): ReactNode => {
	const t = useTranslations('dashboard');
	const searchParams = useSearchParams();
	const queryString = new URLSearchParams(Array.from(searchParams?.entries()))?.toString();
	const {data, isLoading} = useKbFetch<IDashboardJobBreakdown>({
		url: `${API_LINKS.JOBS_BREAKDOWN}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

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
