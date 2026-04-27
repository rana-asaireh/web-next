import React from 'react';
import DashboardCandidateProfilesStats from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-profiles-stats';
import DashboardCandidateApplicationsStats from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-applications-stats';
import DashboardCandidateApplicantsBreakdown from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-applicants-breakdown';
import DashboardCandidateJobseekerAnalysis from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-jobseeker-analysis';
import DashboardCandidateRegistrationSources from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-registration-sources';
import DashboardCandidateRecentRegistrations from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-recent-registrations';
import DashboardCandidateAnalysisCard from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-analysis-card';
import DashboardCandidateGenderCard from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-gender-card';

export const getDashboardCandidateAnalyticsComponentMap = (): Record<string, React.ReactNode> => ({
	'candidate-profiles-stats': <DashboardCandidateProfilesStats />,
	'candidate-applications-stats': <DashboardCandidateApplicationsStats />,
	'candidate-applicants-breakdown': <DashboardCandidateApplicantsBreakdown />,
	'candidate-jobseeker-analysis': <DashboardCandidateJobseekerAnalysis />,
	'candidate-registration-sources': <DashboardCandidateRegistrationSources />,
	'candidate-recent-registrations': <DashboardCandidateRecentRegistrations />,
	'candidate-by-country': <DashboardCandidateAnalysisCard type="by_country" />,
	'candidate-by-city': <DashboardCandidateAnalysisCard type="by_city" />,
	'candidate-by-nationality': <DashboardCandidateAnalysisCard type="by_nationality" />,
	'candidate-by-age-groups': <DashboardCandidateAnalysisCard type="by_age_group" />,
	'candidate-by-education': <DashboardCandidateAnalysisCard type="by_education" />,
	'candidate-by-gender': <DashboardCandidateGenderCard />
});
