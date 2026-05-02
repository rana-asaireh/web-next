'use client';

import {ReactNode, use} from 'react';
import DashboardTabs from '@dashboard/_lib/components/dashboard-tabs';
import {Stack} from '@mantine/core';
import DashboardVacancyAnalyticsDetails from '@dashboard/_lib/components/dashboard-job-analytics/dashboard-vacancy-analytics-details/dashboard-vacancy-analytics-details';
import {FormProvider, useForm} from 'react-hook-form';

const AdminVacancyAnalyticsPage = (props: {searchParams: Promise<Record<string, string | string[]>>}): ReactNode => {
	const searchParams = use(props.searchParams);
	const methods = useForm();

	return (
		<Stack gap="xl">
			<DashboardTabs />
			<FormProvider {...methods}>
				<DashboardVacancyAnalyticsDetails searchParams={searchParams}></DashboardVacancyAnalyticsDetails>
			</FormProvider>
		</Stack>
	);
};

export default AdminVacancyAnalyticsPage;
