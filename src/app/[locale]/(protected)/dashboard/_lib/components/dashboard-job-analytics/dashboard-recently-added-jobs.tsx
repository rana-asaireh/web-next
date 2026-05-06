import React from 'react';
import {useTranslations} from 'next-intl';
import {useDashboardJobPostSearch} from '@dashboard/_lib/hooks/use-dashboard-job-post-search';
import DashboardJobList from '@dashboard/_lib/components/dashboard-job-analytics/dashboard-job-list/dashboard-job-list';

const DashboardRecentlyAddedJobs = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {jobPostSearchData, isLoading} = useDashboardJobPostSearch();
	const jobs = jobPostSearchData?.recently_added?.hits?.hits || [];

	return (
		<DashboardJobList
			title={t('recently_added_jobs_v1')}
			jobs={jobs}
			isLoading={isLoading}
			color="blue"
			noDataLabel={t('no_available_data')}
		/>
	);
};

export default DashboardRecentlyAddedJobs;
