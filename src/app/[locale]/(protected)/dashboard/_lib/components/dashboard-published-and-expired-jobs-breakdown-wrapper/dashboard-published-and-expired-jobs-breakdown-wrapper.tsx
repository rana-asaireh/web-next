'use client';

import {Text, Stack, Card} from '@mantine/core';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import DashboardIconInfoCard from '@dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {IconUser, IconUserFilled} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {formatNumber} from '@bloovo/web-core/utils';
import {useDashboardJobDetails} from '@dashboard/_lib/hooks/dashboard-job-details/use-dashboard-job-details';
import {KbStatisticCard} from '@bloovo/web-core/ui';

const DashboardPublishedAndExpiredJobsBreakdownWrapper = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {data, isLoading} = useDashboardJobDetails();
	const {job_analysis} = data || {};
	const publishedBreakdowns = job_analysis?.active_vacancies_breakdown;
	const expiredBreakdowns = job_analysis?.expired_vacancies_breakdown;
	const {
		number_of_vacancies: publishedCount,
		closed_vacancies: publishedClosed,
		open_vacancies: publishedOpen
	} = publishedBreakdowns ?? {};
	const {
		number_of_vacancies: expiredCount,
		closed_vacancies: expiredClosed,
		open_vacancies: expiredOpen
	} = expiredBreakdowns ?? {};

	return (
		<DashboardPrimarySectionCardWrapper
			headerChildren={
				<Text fw="bold" size="md" c="dark.9">
					{t('published_jobs_breakdown')}
				</Text>
			}
		>
			<Card.Section withBorder inheritPadding py="md">
				<Stack>
					<KbStatisticCard
						label={t('no_of_vacancies')}
						value={formatNumber({value: publishedCount})}
						isLoading={isLoading}
					/>
					<DashboardIconInfoCard
						title={t('no_of_filled_vacancies')}
						value={publishedClosed?.toString()}
						Icon={IconUser}
						isLoading={isLoading}
					/>
					<DashboardIconInfoCard
						title={t('no_of_unfilled_vacancies')}
						value={publishedOpen?.toString()}
						Icon={IconUserFilled}
						isLoading={isLoading}
					/>
				</Stack>
			</Card.Section>
			<Card.Section withBorder inheritPadding py="md">
				<Text fw="bold" c="dark.9">
					{t('expired_jobs_breakdown')}
				</Text>
			</Card.Section>
			<Card.Section withBorder inheritPadding py="md">
				<Stack>
					<KbStatisticCard
						label={t('no_of_vacancies')}
						value={formatNumber({value: expiredCount})}
						bgInfoCard={LAYOUT_COLORS.DANGER_0}
						valueColor={LAYOUT_COLORS.DANGER_4}
						isLoading={isLoading}
					/>
					<DashboardIconInfoCard
						title={t('no_of_filled_vacancies')}
						value={expiredClosed?.toString()}
						Icon={IconUser}
						isLoading={isLoading}
					/>
					<DashboardIconInfoCard
						title={t('no_of_unfilled_vacancies')}
						value={expiredOpen?.toString()}
						Icon={IconUserFilled}
						isLoading={isLoading}
					/>
				</Stack>
			</Card.Section>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardPublishedAndExpiredJobsBreakdownWrapper;
