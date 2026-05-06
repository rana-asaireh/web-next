'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {useDashboardJobPostSearch} from '@dashboard/_lib/hooks/use-dashboard-job-post-search';
import DashboardJobList from '@dashboard/_lib/components/dashboard-job-analytics/dashboard-job-list/dashboard-job-list';

const DashboardExpiredJobs = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {jobPostSearchData, isLoading} = useDashboardJobPostSearch();
	const jobs = jobPostSearchData?.expired?.hits?.hits || [];

	return (
		<DashboardJobList
			title={t('expired_jobs_v1')}
			jobs={jobs}
			isLoading={isLoading}
			color="red"
			noDataLabel={t('no_available_data')}
		/>
	);
};

export default DashboardExpiredJobs;
