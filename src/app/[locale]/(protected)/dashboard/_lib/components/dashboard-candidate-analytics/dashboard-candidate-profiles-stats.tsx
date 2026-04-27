import React from 'react';
import {Stack, Grid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconUserCheck, IconUserOff, IconUserX} from '@tabler/icons-react';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import DashboardIconInfoCard from '@dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {KbStatisticCard} from '@bloovo/web-core/ui';
import {formatNumber} from '@bloovo/web-core/utils';
import {useDashboardCandidateAnalyticsJobseeker} from '@dashboard/_lib/hooks/use-dashboard-candidate-analytics-jobseeker';

const DashboardCandidateProfilesStats = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {jobseekerData, isLoading} = useDashboardCandidateAnalyticsJobseeker();
	const {total_candidate, completed_profile, incomplete_profile, inactive_profile} = jobseekerData ?? {};

	return (
		<DashboardPrimarySectionCardWrapper>
			<Stack>
				<KbStatisticCard
					label={t('total_no_of_candidates')}
					value={formatNumber({value: total_candidate})}
					isLoading={isLoading}
				/>
				<Grid grow>
					<Grid.Col span={{base: 12, lg: 6}}>
						<DashboardIconInfoCard
							title={t('completed_profiles')}
							value={completed_profile ?? 0}
							Icon={IconUserCheck}
							colorIcon="success"
							bgIcon="var(--mantine-color-green-0)"
							isLoading={isLoading}
						/>
					</Grid.Col>
					<Grid.Col span={{base: 12, lg: 6}}>
						<DashboardIconInfoCard
							title={t('incomplete_profiles')}
							value={incomplete_profile ?? 0}
							Icon={IconUserX}
							colorIcon="danger"
							bgIcon="var(--mantine-color-red-0)"
							isLoading={isLoading}
						/>
					</Grid.Col>
					<Grid.Col span={12}>
						<DashboardIconInfoCard
							title={t('inactive_profiles')}
							value={inactive_profile ?? 0}
							Icon={IconUserOff}
							colorIcon="primary"
							bgIcon="primary.1"
							isLoading={isLoading}
						/>
					</Grid.Col>
				</Grid>
			</Stack>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardCandidateProfilesStats;
