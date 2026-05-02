'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {useDashboardJobPostSearch} from '@dashboard/_lib/hooks/use-dashboard-job-post-search';
import DashboardJobList from '@dashboard/_lib/components/dashboard-job-analytics/dashboard-job-list/dashboard-job-list';

const DashboardSoonToExpireJobs = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {jobPostSearchData, isLoading} = useDashboardJobPostSearch();
	const jobs = jobPostSearchData?.soon_to_expire?.hits?.hits || [];

	return (
		<DashboardJobList
			title={t('soon_to_expire_jobs')}
			jobs={jobs}
			isLoading={isLoading}
			color="yellow"
			noDataLabel={t('no_available_data')}
		/>
	);
};

export default DashboardSoonToExpireJobs;
