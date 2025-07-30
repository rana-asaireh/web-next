'use client';

import React, {ReactNode, use} from 'react';
import DashboardVacancyAnalyticsDetailsWrapper from '@dashboard/_lib/components/dashboard-vacancy-analytics-details/dashboard-vacancy-analytics-details-wrapper';

const AdminDashboardVacancyAnalyticsPage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	const searchParams = use(props.searchParams);

	return (
		<DashboardVacancyAnalyticsDetailsWrapper searchParams={searchParams} />
	);
};

export default AdminDashboardVacancyAnalyticsPage;
