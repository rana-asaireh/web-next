import {Card} from '@mantine/core';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import {useTranslations} from 'next-intl';
import {Text} from '@mantine/core';
import DashboardJobsBreakdown from '@dashboard/_lib/components/dashboard-jobs-breakdown/dashboard-jobs-breakdown';
import DashboardActiveJobsAgeing from '@dashboard/_lib/components/dashboard-active-jobs-ageing/dashboard-active-jobs-ageing';

const DashboardPublishedJobsBreakdownWrapper = (): React.ReactNode => {
	const t = useTranslations('dashboard');

	return (
		<DashboardPrimarySectionCardWrapper
			headerChildren={
				<Text size="md" fw="bold" c="dark.9">
					{t('published_jobs_breakdown')}
				</Text>
			}
		>
			<Card.Section withBorder inheritPadding py="md">
				<DashboardJobsBreakdown />
			</Card.Section>
			<Card.Section withBorder inheritPadding py="md">
				<Text fw="bold" c="dark.9" mb="md">
					{t('active_jobs_ageing_v2')}
				</Text>
				<DashboardActiveJobsAgeing />
			</Card.Section>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardPublishedJobsBreakdownWrapper;
