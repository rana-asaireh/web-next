import React from 'react';
import {Card, Text} from '@mantine/core';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import {useTranslations} from 'next-intl';
import DashboardActiveVacanciesBreakdown from '@dashboard/_lib/components/dashboard-active-vacancies-breakdown/dashboard-active-vacancies-breakdown';
import DashboardVacanciesAnalytics from '@dashboard/_lib/components/dashboard-vacancies-analytics/dashboard-vacancies-analytics';

const DashboardActiveVacanciesBreakdownWrapper = (): React.ReactNode => {
	const t = useTranslations('dashboard');

	return (
		<DashboardPrimarySectionCardWrapper
			headerChildren={
				<Text size="md" fw="bold" c="dark.9">
					{t('active_vacancies_breakdown_v2')}
				</Text>
			}
		>
			<Card.Section withBorder inheritPadding py="md">
				<DashboardActiveVacanciesBreakdown />
			</Card.Section>
			<Card.Section withBorder inheritPadding py="md">
				<DashboardVacanciesAnalytics />
			</Card.Section>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardActiveVacanciesBreakdownWrapper;
