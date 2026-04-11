'use client';

import {Text, CardSection, Stack} from '@mantine/core';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import DashboardIconInfoCard from '@dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {IconUser, IconUserFilled} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {formatNumber} from '@bloovo/web-core/utils';
import {useDashboardJobDetails} from '@dashboard/_lib/components/dashboard-job-details/hooks/use-dashboard-job-details';
import {KbStatisticCard} from '@bloovo/web-core/ui';

const DashboardPublishedAndExpiredJobsBreakdownWrapper = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {data, isLoading} = useDashboardJobDetails();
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
