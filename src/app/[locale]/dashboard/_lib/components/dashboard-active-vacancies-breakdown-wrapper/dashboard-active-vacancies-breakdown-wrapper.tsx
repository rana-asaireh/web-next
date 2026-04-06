'use client';

import React from 'react';
import {CardSection, Text} from '@mantine/core';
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
			<CardSection withBorder inheritPadding py="md">
				<DashboardActiveVacanciesBreakdown />
			</CardSection>
			<CardSection withBorder inheritPadding py="md">
				<DashboardVacanciesAnalytics />
			</CardSection>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardActiveVacanciesBreakdownWrapper;
