'use client';

import {CardSection} from '@mantine/core';
import DashboardPrimarySectionCardWrapper from '@locale/dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import {useTranslations} from 'next-intl';
import {Text} from '@mantine/core';
import DashboardJobsBreakdown from '@locale/dashboard/_lib/components/dashboard-jobs-breakdown/dashboard-jobs-breakdown';
import DashboardActiveJobsAgeing from '@locale/dashboard/_lib/components/dashboard-active-jobs-ageing/dashboard-active-jobs-ageing';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';

const DashboardPublishedJobsBreakdownWrapper = (): React.ReactNode => {
	const t = useTranslations('dashboard');

	return (
		<DashboardPrimarySectionCardWrapper
			headerChildren={
				<Text size="md" fw="bold" c={LAYOUT_COLORS.HEADING}>
					{t('jobs_breakdown')}
				</Text>
			}
		>
			<CardSection withBorder inheritPadding py="md">
				<DashboardJobsBreakdown />
			</CardSection>
			<CardSection withBorder inheritPadding py="md">
				<DashboardActiveJobsAgeing />
			</CardSection>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardPublishedJobsBreakdownWrapper;
