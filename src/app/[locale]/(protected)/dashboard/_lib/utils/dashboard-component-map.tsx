import React from 'react';
import DashboardPublishedJobsBreakdownWrapper from '@dashboard/_lib/components/dashboard-published-jobs-breakdown-wrapper/dashboard-published-jobs-breakdown-wrapper';
import DashboardActiveVacanciesBreakdownWrapper from '@dashboard/_lib/components/dashboard-active-vacancies-breakdown-wrapper/dashboard-active-vacancies-breakdown-wrapper';
import DashboardExpiredVacanciesBreakdownWrapper from '@dashboard/_lib/components/dashboard-expired-vacancies-breakdown-wrapper/dashboard-expired-vacancies-breakdown-wrapper';
import DashboardJobsVsApplications from '@dashboard/_lib/components/dashboard-jobs-vs-applications/dashboard-jobs-vs-applications';
import DashboardJobsByLocations from '@dashboard/_lib/components/dashboard-jobs-by-locations/dashboard-jobs-by-locations';
import DashboardActivities from '@dashboard/_lib/components/dashboard-activities/dashboard-activities';
import DashboardJobSourcingSummary from '@dashboard/_lib/components/dashboard-job-sourcing-summary/dashboard-job-sourcing-summary';
import DashboardOfferDetails from '@dashboard/_lib/components/dashboard-offer-details/dashboard-offer-details';
import DashboardHiringStatus from '@dashboard/_lib/components/dashboard-hiring-status/dashboard-hiring-status';
import DashboardFunnelAnalytics from '@dashboard/_lib/components/dashboard-funnel-analytics/dashboard-funnel-analytics';
import DashboardFunnelSectionTitle from '@dashboard/_lib/components/dashboard-funnel-analytics/dashboard-funnel-section-title';
import DashboardRecruitmentConversions from '@dashboard/_lib/components/dashboard-recruitment-conversions/dashboard-recruitment-conversions';
import DashboardRecentlyAddedJobs from '@dashboard/_lib/components/dashboard-recently-added-jobs/dashboard-recently-added-jobs';
import DashboardSoonToExpireJobs from '@dashboard/_lib/components/dashboard-soon-to-expire-jobs/dashboard-soon-to-expire-jobs';
import DashboardExpiredJobs from '@dashboard/_lib/components/dashboard-expired-jobs/dashboard-expired-jobs';
import DashboardJobDetails from '@dashboard/_lib/components/dashboard-job-details/dashboard-job-details';
import DashboardApplicantsAnalysisSub from '@dashboard/_lib/components/dashboard-applicants-analysis/dashboard-applicants-analysis-sub';
import {IDashboardComponentMapProps} from '@dashboard/_lib/models/dashboard-layout.interface';

export const getDashboardComponentMap = ({
	isEditMode,
	layout,
	reorderStats,
	toggleStatVisibility
}: IDashboardComponentMapProps): Record<string, React.ReactNode> => {
	return {
		// Job & vacancy stats
		'published-jobs': <DashboardPublishedJobsBreakdownWrapper />,
		'active-vacancies': <DashboardActiveVacanciesBreakdownWrapper />,
		'expired-vacancies': <DashboardExpiredVacanciesBreakdownWrapper />,

		// Applications stats
		'jobs-vs-applications': <DashboardJobsVsApplications />,

		// Jobs by locations
		'jobs-by-locations': <DashboardJobsByLocations />,
		activities: <DashboardActivities />,

		// Job sourcing
		'job-sourcing-summary': <DashboardJobSourcingSummary />,

		// Applicants analysis - individual cards
		'applicants-analysis-by-country': <DashboardApplicantsAnalysisSub type="country" />,
		'applicants-analysis-by-city': <DashboardApplicantsAnalysisSub type="city" />,
		'applicants-analysis-by-nationality': <DashboardApplicantsAnalysisSub type="nationality" />,
		'applicants-analysis-by-age-groups': <DashboardApplicantsAnalysisSub type="age_group" />,
		'applicants-analysis-by-education': <DashboardApplicantsAnalysisSub type="education" />,
		'applicants-analysis-by-gender': <DashboardApplicantsAnalysisSub type="gender" />,

		// Job details (internal drag-and-drop for individual stats)
		'job-details': (
			<DashboardJobDetails
				isEditMode={isEditMode}
				stats={layout.job_detail_stats}
				reorderStats={reorderStats}
				toggleStatVisibility={toggleStatVisibility}
			/>
		),

		// Offer details
		'offer-details': <DashboardOfferDetails />,

		// Hiring pipeline
		'current-hiring-status': <DashboardHiringStatus type="current" />,
		'last-stage-status': <DashboardHiringStatus type="last" />,

		// Funnel analytics
		'funnel-template-selector': <DashboardFunnelSectionTitle />,
		'recruitment-funnel': <DashboardFunnelAnalytics type="funnel" />,
		'recruitment-process-length': <DashboardFunnelAnalytics type="process" />,
		'recruitment-metrics': <DashboardFunnelAnalytics type="metrics" />,
		'recruitment-conversions': <DashboardRecruitmentConversions />,

		// Job lists
		'recently-added-jobs': <DashboardRecentlyAddedJobs />,
		'soon-to-expire-jobs': <DashboardSoonToExpireJobs />,
		'expired-job-list': <DashboardExpiredJobs />
	};
};
