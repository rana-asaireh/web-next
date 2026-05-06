'use client';

import {Anchor, Box, Breadcrumbs, Stack, Text} from '@mantine/core';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {ADMIN_DASHBOARD_ROUTES, DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import Link from 'next/link';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {IconChevronRight} from '@tabler/icons-react';

const DashboardVacancyAnalyticsDetailsHeader = (): ReactNode => {
	const t = useTranslations('dashboard');
	const {userLightData} = useCurrentUserContext();
	const dashboardPage = getRouteWithLocale({route: ADMIN_DASHBOARD_ROUTES.ADMIN_DASHBOARD_JOB_ANALYTICS});
	const vacanciesAnalyticsDetailsPageRoute = DASHBOARD_ROUTES.VACANCIES_ANALYTICS_DETAILS(userLightData?.type);

	return (
		<Stack gap="xl">
			<Breadcrumbs
				separator={<IconChevronRight fontSize={24} color="var(--mantine-color-secondary-text)" />}
				separatorMargin="0"
			>
				<Anchor component={Link} href={dashboardPage} c="secondary" tt="uppercase">
					{t('dashboard')}
				</Anchor>
				<Text c="primary" tt="uppercase">
					{t('vacancy_analysis')}
				</Text>
			</Breadcrumbs>

			<Box w={{base: '100%', md: '50%', lg: '35%'}}>
				<KbTopSearchPrimaryInput
					resetConfig={{
						resetAdvanceFilter: true,
						redirectionPath: vacanciesAnalyticsDetailsPageRoute,
						keepQueryParams: ['vacancy_analysis_type', 'vacancy_analysis_year'],
						keysToRevalidate: [API_LINKS.VACANCIES_ANALYSIS]
					}}
				/>
			</Box>
		</Stack>
	);
};

export default DashboardVacancyAnalyticsDetailsHeader;
