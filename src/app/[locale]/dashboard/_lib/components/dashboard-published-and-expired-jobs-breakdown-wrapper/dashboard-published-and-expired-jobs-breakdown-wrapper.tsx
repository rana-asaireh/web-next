'use client';

import {Text, CardSection, Stack} from '@mantine/core';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import DashboardIconInfoCard from '@dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {IconUser, IconUserFilled} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IDashboardJobBreakdown} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {useSearchParams} from 'next/navigation';
import {formatNumber} from '@bloovo/web-core/utils';
import {KbStatisticCard} from '@bloovo/web-core/ui';

const DashboardPublishedAndExpiredJobsBreakdownWrapper = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const searchParams = useSearchParams();
	const queryString = new URLSearchParams(Array?.from(searchParams?.entries()))?.toString();
	const {data, isLoading} = useKbFetch<IDashboardJobBreakdown>({
		url: `${API_LINKS.JOBS_BREAKDOWN}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});
	const {job_analysis} = data || {};
	const publishedBreakdowns = job_analysis?.active_vacancies_breakdown;
	const expiredBreakdowns = job_analysis?.expired_vacancies_breakdown;

	return (
		<DashboardPrimarySectionCardWrapper
			headerChildren={
				<Text fw="bold" size="md" c="dark.9">
					{t('published_jobs_breakdown')}
				</Text>
			}
		>
			<CardSection withBorder inheritPadding py="md">
				<Stack>
					<KbStatisticCard
						label={t('no_of_vacancies')}
						value={formatNumber({
							value: publishedBreakdowns?.number_of_vacancies
						})}
						isLoading={isLoading}
					/>
					<DashboardIconInfoCard
						title={t('no_of_filled_vacancies')}
						value={publishedBreakdowns?.closed_vacancies?.toString()}
						Icon={IconUser}
						isLoading={isLoading}
					/>
					<DashboardIconInfoCard
						title={t('no_of_unfilled_vacancies')}
						value={publishedBreakdowns?.open_vacancies?.toString()}
						Icon={IconUserFilled}
						isLoading={isLoading}
					/>
				</Stack>
			</CardSection>
			<CardSection withBorder inheritPadding py="md">
				<Text fw="bold" c="dark.9">
					{t('expired_jobs_breakdown')}
				</Text>
			</CardSection>
			<CardSection withBorder inheritPadding py="md">
				<Stack>
					<KbStatisticCard
						label={t('no_of_vacancies')}
						value={formatNumber({
							value: expiredBreakdowns?.number_of_vacancies
						})}
						bgInfoCard={LAYOUT_COLORS.DANGER_0}
						valueColor={LAYOUT_COLORS.DANGER_4}
						isLoading={isLoading}
					/>
					<DashboardIconInfoCard
						title={t('no_of_filled_vacancies')}
						value={expiredBreakdowns?.closed_vacancies?.toString()}
						Icon={IconUser}
						isLoading={isLoading}
					/>
					<DashboardIconInfoCard
						title={t('no_of_unfilled_vacancies')}
						value={expiredBreakdowns?.open_vacancies?.toString()}
						Icon={IconUserFilled}
						isLoading={isLoading}
					/>
				</Stack>
			</CardSection>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardPublishedAndExpiredJobsBreakdownWrapper;
