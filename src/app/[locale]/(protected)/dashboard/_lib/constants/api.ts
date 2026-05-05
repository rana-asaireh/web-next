const BASE = '/dashboard';

export const API_LINKS = {
	/** Used by: DashboardJobsBreakdown, DashboardActiveJobsAgeing, DashboardPublishedAndExpiredJobsBreakdownWrapper */
	JOBS_BREAKDOWN: `${BASE}/job-post-data`,

	/** Used by: useDashboardReport – exports a dashboard jobs report as excel  */
	DASHBOARD_REPORT: `/job-post/export-dashboard-jobs`,

	/** Used by: DashboardTopKeyWordsSearch, useTopKeywordsSearchWrapper */
	CANDIDATE_SEARCH: `${BASE}/total-keyword-search`,

	/** Used by: DashboardVacanciesAnalytics, DashboardVacancyAnalyticsDetails */
	VACANCIES_ANALYSIS: `${BASE}/vacancies-analysis`,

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
	JOB_POST_SEARCH: `${BASE}/job-post-search?limit=30`,

	/** Used by: useDashboardOffers */
	OFFERS: `${BASE}/offers`,

	// ── Analytics modal data endpoints ──────────────────────────────────────

	/** Used by: DashboardAnalyticsModal – job applications details (paginated) */
	MODAL_APPLICATIONS_DETAILS: `${BASE}/job-applications-details`,

	/** Used by: DashboardAnalyticsModal – job post details by status (paginated) */
	MODAL_JOB_POST_DETAILS: `${BASE}/job-post-details`,

	/** Used by: DashboardAnalyticsModal – last-stage jobs list (paginated) */
	MODAL_LAST_STAGE_JOBS: `${BASE}/last-stage-jobs`,

	/** Used by: DashboardAnalyticsModal – referred candidates list (paginated) */
	MODAL_REFERRED_CANDIDATES: `${BASE}/referred-candidates`,

	// ── Analytics modal export endpoints ────────────────────────────────────

	/** Used by: DashboardAnalyticsModal – export job applications to Excel */
	EXPORT_APPLICATIONS_DETAILS: `${BASE}/export-job-applications-details`,

	/** Used by: DashboardAnalyticsModal – export job post details to Excel (append /{status}) */
	EXPORT_JOB_POST_DETAILS: `${BASE}/export-job-post-details`,

	/** Used by: DashboardAnalyticsModal – export offers to Excel */
	EXPORT_OFFERS: `${BASE}/export-offers`,

	/** Used by: DashboardAnalyticsModal – export last-stage job posts to Excel */
	EXPORT_LAST_STAGE_JOBS: `${BASE}/export-job-posts-details`,

	/** Used by: DashboardAnalyticsModal – export referred candidates to Excel */
	EXPORT_REFERRED_CANDIDATES: `${BASE}/export-referred-candidates`,

	/** Used by: DashboardFunnelAnalytics – export funnel analytics (stage duration + funnel) to Excel */
	EXPORT_FUNNEL_ANALYTICS: `${BASE}/export-funnel-analytics`,

	/** Used by: useDashboardLayout – GET/PUT persisted dashboard layout */
	DASHBOARD_LAYOUT: `/layout/dashboard-job-analytics`,

	// ── Job Requisitions ────────────────────────────────────────────────────

	/** Used by: useDashboardJobRequisitionsBudgeted */
	JOB_REQUISITIONS_BUDGETED: `${BASE}/job-requisitions-budgeted-vacancies`,

	/** Used by: useDashboardJobRequisitionsRequested */
	JOB_REQUISITIONS_REQUESTED_STATS: `${BASE}/requested-vacancies-stats`,

	/** Used by: useDashboardJobRequisitionsCalculation */
	JOB_REQUISITIONS_CALCULATION: `${BASE}/requisition-calculation`,

	// ── Activities – process logs ────────────────────────────────────────────

	/** Used by: useDashboardProcessLogs – fetch process logs for a job application */
	PROCESS_LOGS: '/job-applications/{id}/application-process-logs',

	/** Used by: useDashboardProcessLogsDownload – POST to generate downloadable process log file */
	DOWNLOAD_PROCESS_LOGS: '/job-applications/application-process-logs-download',

	JOB_REQUISITIONS_BREAKDOWN: `${BASE}/job-post-data`,

	/** Used by: useDashboardJobRequisitionsLayout – GET/PUT persisted job requisitions layout */
	JOB_REQUISITIONS_LAYOUT: `/layout/dashboard-job-requisitions`,

	JOB_REQUISITIONS_JOBS_TITLES: `${BASE}/jobs-titles?requested_approved=true&limit=200`
};
