const BASE = '/dashboard';

export const API_LINKS = {
	/** Used by: DashboardJobsBreakdown, DashboardActiveJobsAgeing, DashboardPublishedAndExpiredJobsBreakdownWrapper */
	JOBS_BREAKDOWN: `${BASE}/job-post-data`,

	/** Used by: useDashboardReport – exports a dashboard jobs report as excel  */
	DASHBOARD_REPORT: `/job-post/export-dashboard-jobs`,

	/** Used by: DashboardTopKeyWordsSearch, useTopKeywordsSearchWrapper */
	CANDIDATE_SEARCH: `${BASE}/total-keyword-search`,

	/** Used by: DashboardVacanciesAnalytics, DashboardVacancyAnalyticsDetails */
	VACANCIES_ANALYSIS: `${BASE}/vacancies-country-city`,

	/** Used by: useDashboardJobsVsApplications */
	APPLICATION_STATS: `${BASE}/jobs-vs-applications`,

	/** Used by: DashboardVacanciesAnalytics (year dropdown) */
	VACANCIES_YEARS: `${BASE}/jobs-titles`,

	/** Used by: useDashboardActivities, page.tsx (filter) */
	DASHBOARD_ACTIVITIES: `${BASE}/latest-activities`,

	/** Used by: useDashboardJobsByLocations */
	DASHBOARD_BY_LOCATION: `${BASE}/jobs-by-country`
};
