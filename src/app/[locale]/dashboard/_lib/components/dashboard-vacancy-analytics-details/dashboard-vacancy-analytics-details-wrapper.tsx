import React, {memo, ReactNode} from 'react';
import {FormProvider, useForm} from 'react-hook-form';

import {getDefaultValues} from '@dashboard/_lib/utils/dasboard-vacancy-analytics-details';
import DashboardVacancyAnalyticsDetails from '@dashboard/_lib/components/dashboard-vacancy-analytics-details/dashboard-vacancy-analytics-details';

const DashboardVacancyAnalyticsDetailsWrapper = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): ReactNode => {
	const {vacancyAnalysisType, vacancyAnalysisYear} = searchParams ?? {};
	const methods = useForm({
		defaultValues: Object.keys(searchParams).length
			? {
				vacancyAnalysisYear,
				vacancyAnalysisType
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

export default memo(DashboardVacancyAnalyticsDetailsWrapper);
