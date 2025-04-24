import React, {ReactNode} from 'react';
import {Box, CardSection, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import JbStatisticCard from '@core/ui/components/jb-statistic-card/jb-statistic-card';
import DashboardProgressWithLegend from '@locale/dashboard/_lib/components/dashboard-progress-with-legend/dashboard-progress-with-legend';
import {useTranslations} from 'next-intl';
import useJbFetch from '@hooks/use-jb-fetch';
import {IDashboardJobBreakdown} from '@locale/dashboard/_lib/models/dashboard-jobs-breakdown.interface';
import {API_LINKS} from '@locale/dashboard/_lib/constants/api';
import {useDashboardActiveJobsAgeing} from '@locale/dashboard/_lib/components/dashboard-progress-with-legend/hooks/use-dashboard-active-jobs-ageing';
import {useSearchParams} from 'next/navigation';
import {formatNumber} from '@/core/utils/general';

const DashboardActiveJobsAgeing = (): ReactNode => {
	const t = useTranslations('dashboard');
	const searchParams = useSearchParams();
	const queryString = new URLSearchParams(
		Array.from(searchParams?.entries())
	)?.toString();
	const {data, isLoading} = useJbFetch<IDashboardJobBreakdown>({
		url: `${API_LINKS.JOBS_BREAKDOWN}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});
	const {getValues, legendLabels} = useDashboardActiveJobsAgeing();
	const jobsAgeing = data?.jobsAgeing;
	const values = getValues({jobsAgeing});

	return (
		<>
			<CardSection withBorder inheritPadding py="md">
				<Text fw="bold" c={LAYOUT_COLORS.HEADING}>
					{t('published_jobs_ageing')}
				</Text>
			</CardSection>
			<CardSection withBorder inheritPadding py="md">
				<JbStatisticCard
					value={formatNumber({
						value: data?.jobsBreakdown.publishedJobs
					})}
					label={t('no_of_published_jobs')}
					isLoading={isLoading}
				></JbStatisticCard>

				<Box py="md">
					<DashboardProgressWithLegend
						values={values}
						legendLabels={legendLabels}
						isLoading={isLoading}
					></DashboardProgressWithLegend>
				</Box>
			</CardSection>
		</>
	);
};

export default DashboardActiveJobsAgeing;
