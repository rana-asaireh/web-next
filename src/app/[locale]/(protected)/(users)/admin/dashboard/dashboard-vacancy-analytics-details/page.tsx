'use client';

import React, {ReactNode, use} from 'react';
import {FormProvider, useForm} from 'react-hook-form';
import DashboardVacancyAnalyticsDetails from '@dashboard/_lib/components/dashboard-job-analytics/dashboard-vacancy-analytics-details/dashboard-vacancy-analytics-details';

const AdminDashboardVacancyAnalyticsPage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	const searchParams = use(props.searchParams);
	const methods = useForm();

	return (
		<FormProvider {...methods}>
			<DashboardVacancyAnalyticsDetails searchParams={searchParams}></DashboardVacancyAnalyticsDetails>
		</FormProvider>
	);
};

export default AdminDashboardVacancyAnalyticsPage;
