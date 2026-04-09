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
	DASHBOARD_BY_LOCATION: `${BASE}/jobs-by-country`,

	/** Used by: useDashboardJobSources */
	JOB_SOURCES: `${BASE}/jobs-sources`,

	/** Used by: useDashboardApplicantsAnalysis */
	APPLICANTS_ANALYSIS: `${BASE}/job-application-data`,

	/** Used by: useDashboardHiringStatus */
	CURRENT_HIRING_STATUS: `${BASE}/current-hiring-status`,

	/** Used by: useDashboardLastStageStatus */
	LAST_STAGE_STATUS: `${BASE}/last-stage-status`,

	/** Used by: useDashboardFunnelAnalytics */
	FUNNEL_ANALYTICS: `${BASE}/funnel-analytics`,

	/** Used by: useDashboardRecruitmentConversions */
	RECRUITMENT_CONVERSIONS: `${BASE}/recruitment-conversions`,

	/** Used by: useDashboardRecruitmentProcess */
	RECRUITMENT_PROCESS: `${BASE}/recruitment-process`,

	/** Used by: useDashboardJobPostSearch */
	JOB_POST_SEARCH: `${BASE}/job-post-search`,

	/** Used by: useDashboardOffers */
	OFFERS: `${BASE}/offers`
};
