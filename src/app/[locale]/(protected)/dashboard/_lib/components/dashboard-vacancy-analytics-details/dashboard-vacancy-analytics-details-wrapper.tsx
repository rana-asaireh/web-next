'use client';

import {ReactNode} from 'react';
import {FormProvider, useForm} from 'react-hook-form';
import DashboardVacancyAnalyticsDetails from './dashboard-vacancy-analytics-details';

const DashboardVacancyAnalyticsDetailsWrapper = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): ReactNode => {
	const methods = useForm();

	return (
		<FormProvider {...methods}>
			<DashboardVacancyAnalyticsDetails searchParams={searchParams}></DashboardVacancyAnalyticsDetails>
		</FormProvider>
	);
};

export default DashboardVacancyAnalyticsDetailsWrapper;
