'use client';

import React, {ReactNode, use} from 'react';
import DashboardVacancyAnalyticsDetailsWrapper from '@dashboard/_lib/components/dashboard-vacancy-analytics-details/dashboard-vacancy-analytics-details-wrapper';
import DashboardTabs from '@locale/dashboard/_lib/components/dashboard-tabs/dashboard-tabs';
import {Stack} from '@mantine/core';

const DashboardVacancyAnalyticsPage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	const searchParams = use(props.searchParams);

	return (
		<Stack gap="xl">
			<DashboardTabs />
			<DashboardVacancyAnalyticsDetailsWrapper searchParams={searchParams} />
		</Stack>
	);
};

export default DashboardVacancyAnalyticsPage;
