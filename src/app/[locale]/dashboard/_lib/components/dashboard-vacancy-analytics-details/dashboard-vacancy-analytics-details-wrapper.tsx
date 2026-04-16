import React, {memo, ReactNode} from 'react';
import {FormProvider, useForm} from 'react-hook-form';
import {getDashboardDefaultValues} from '@dashboard/_lib/utils/dashboard';
import DashboardVacancyAnalyticsDetails from './dashboard-vacancy-analytics-details';

const DashboardVacancyAnalyticsDetailsWrapper = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): ReactNode => {
	const {vacancy_analysis_type, vacancy_analysis_year} = searchParams ?? {};
	const dashboardDefaults = getDashboardDefaultValues();
	const methods = useForm({
		defaultValues: Object.keys(searchParams).length
			? {
					vacancy_analysis_year: vacancy_analysis_year || dashboardDefaults.vacancy_analysis_year,
					vacancy_analysis_type: vacancy_analysis_type || dashboardDefaults.vacancy_analysis_type
				}
			: {
					vacancy_analysis_type: dashboardDefaults.vacancy_analysis_type,
					vacancy_analysis_year: dashboardDefaults.vacancy_analysis_year
				}
	});

	return (
		<FormProvider {...methods}>
			<DashboardVacancyAnalyticsDetails searchParams={searchParams}></DashboardVacancyAnalyticsDetails>
		</FormProvider>
	);
};

export default memo(DashboardVacancyAnalyticsDetailsWrapper);
