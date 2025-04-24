'use client';

import {Text, CardSection, Stack} from '@mantine/core';
import DashboardPrimarySectionCardWrapper from '@locale/dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import JbStatisticCard from '@core/ui/components/jb-statistic-card/jb-statistic-card';
import DashboardIconInfoCard from '@locale/dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {IconUser, IconUserFilled} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import useJbFetch from '@hooks/use-jb-fetch';
import {IDashboardJobBreakdown} from '@locale/dashboard/_lib/models/dashboard-jobs-breakdown.interface';
import {API_LINKS} from '@locale/dashboard/_lib/constants/api';
import {useSearchParams} from 'next/navigation';
import {formatNumber} from '@/core/utils/general';

const DashboardPublishedAndExpiredJobsBreakdownWrapper =
	(): React.ReactNode => {
		const t = useTranslations('dashboard');
		const searchParams = useSearchParams();
		const queryString = new URLSearchParams(
			Array?.from(searchParams?.entries())
		)?.toString();
		const {data, isLoading} = useJbFetch<IDashboardJobBreakdown>({
			url: `${API_LINKS.JOBS_BREAKDOWN}?${queryString}`,
			swrOptions: {
				revalidateOnMount: true
			}
		});
		const {expiredBreakdowns, publishedBreakdowns} = data || {};

		return (
			<DashboardPrimarySectionCardWrapper
				headerChildren={
					<Text fw="bold" size="md" c={LAYOUT_COLORS.HEADING}>
						{t('Published_jobs_breakdown')}
					</Text>
				}
			>
				<CardSection withBorder inheritPadding py="md">
					<Stack>
						<JbStatisticCard
							label={t('no_of_vacancies')}
							value={formatNumber({
								value: publishedBreakdowns?.totalVacancies
							})}
							isLoading={isLoading}
						/>
						<DashboardIconInfoCard
							title={t('no_of_filled_vacancies')}
							value={publishedBreakdowns?.filledVacancies}
							Icon={IconUser}
							isLoading={isLoading}
						/>
						<DashboardIconInfoCard
							title={t('no_of_unfilled_vacancies')}
							value={publishedBreakdowns?.unfilledVacancies}
							Icon={IconUserFilled}
							isLoading={isLoading}
						/>
					</Stack>
				</CardSection>
				<CardSection withBorder inheritPadding py="md">
					<Text fw="bold" c={LAYOUT_COLORS.HEADING}>
						{t('expired_jobs_breakdown')}
					</Text>
				</CardSection>
				<CardSection withBorder inheritPadding py="md">
					<Stack>
						<JbStatisticCard
							label={t('no_of_vacancies')}
							value={formatNumber({
								value: expiredBreakdowns?.totalVacancies
							})}
							bgInfoCard={LAYOUT_COLORS.DANGER_0}
							valueColor={LAYOUT_COLORS.DANGER_4}
							isLoading={isLoading}
						/>
						<DashboardIconInfoCard
							title={t('no_of_filled_vacancies')}
							value={expiredBreakdowns?.filledVacancies}
							Icon={IconUser}
							isLoading={isLoading}
						/>
						<DashboardIconInfoCard
							title={t('no_of_unfilled_vacancies')}
							value={expiredBreakdowns?.unfilledVacancies}
							Icon={IconUserFilled}
							isLoading={isLoading}
						/>
					</Stack>
				</CardSection>
			</DashboardPrimarySectionCardWrapper>
		);
	};

export default DashboardPublishedAndExpiredJobsBreakdownWrapper;
