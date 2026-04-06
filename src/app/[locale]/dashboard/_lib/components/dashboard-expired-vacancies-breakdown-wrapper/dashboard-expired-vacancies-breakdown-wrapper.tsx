'use client';

import React from 'react';
import {CardSection, Text} from '@mantine/core';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import {useTranslations} from 'next-intl';
import DashboardExpiredVacanciesBreakdown from '@dashboard/_lib/components/dashboard-expired-vacancies-breakdown/dashboard-expired-vacancies-breakdown';
import DashboardTopKeyWordsSearch from '@dashboard/_lib/components/dashboard-top-keywords-search/dashboard-top-key-words-search';

const DashboardExpiredVacanciesBreakdownWrapper = (): React.ReactNode => {
	const t = useTranslations('dashboard');

	return (
		<DashboardPrimarySectionCardWrapper
			headerChildren={
				<Text size="md" fw="bold" c="dark.9">
					{t('expired_vacancies_title')}
				</Text>
			}
		>
			<CardSection withBorder inheritPadding py="md">
				<DashboardExpiredVacanciesBreakdown />
			</CardSection>
			<CardSection withBorder inheritPadding py="md" pb="xs">
				<Text fw="bold" c="dark.9">
					{t('candidate_searches')}
				</Text>
				<DashboardTopKeyWordsSearch />
			</CardSection>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardExpiredVacanciesBreakdownWrapper;
