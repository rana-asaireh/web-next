'use client';

import React, {ReactNode, use} from 'react';
import {FormProvider, useForm} from 'react-hook-form';
import DashboardVacancyAnalyticsDetails from '@dashboard/_lib/components/dashboard-vacancy-analytics-details/dashboard-vacancy-analytics-details';
import {getDefaultValues} from '@dashboard/_lib/utils/dasboard-vacancy-analytics-details';

const Page = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	const searchParams = use(props.searchParams);
	const {vacancyAnalysisType, vacancyAnalysisYear} = searchParams || {};
	const vacancyAnalysisTypeAsString = vacancyAnalysisType as string;
	const vacancyAnalysisYearAsString = vacancyAnalysisYear as string;
	const methods = useForm({
		defaultValues: Object.keys(searchParams).length
			? {
				vacancyAnalysisYear: vacancyAnalysisYearAsString,
				vacancyAnalysisType: vacancyAnalysisTypeAsString
			}
			: getDefaultValues()
	});

	return (
		<FormProvider {...methods}>
			<DashboardVacancyAnalyticsDetails
				searchParams={searchParams}
			></DashboardVacancyAnalyticsDetails>
		</FormProvider>
	);
};

export default Page;
