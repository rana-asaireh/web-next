'use client';

import {Divider, Text} from '@mantine/core';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useTranslations} from 'next-intl';
import DashboardTopKeyWordsSearch from '@dashboard/_lib/components/dashboard-top-keywords-search/dashboard-top-key-words-search';
import DashboardVacanciesAnalytics from '@dashboard/_lib/components/dashboard-vacancies-analytics/dashboard-vacancies-analytics';

const DashboardVacanciesAnalyticsWrapper = (): React.ReactNode => {
	const t = useTranslations('dashboard');

	return (
		<DashboardPrimarySectionCardWrapper>
			<DashboardVacanciesAnalytics />
			<Divider mx="-md" />
			<Text py="md" fw="bold" c={LAYOUT_COLORS.HEADING}>
				{t('candidate_searches')}
			</Text>
			<DashboardTopKeyWordsSearch />
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardVacanciesAnalyticsWrapper;
