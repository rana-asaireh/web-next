import React from 'react';
import DashboardCandidateRegistrationGender from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-registration-gender';
import {useDashboardCandidateAnalyticsJobseeker} from '@dashboard/_lib/hooks/use-dashboard-candidate-analytics-jobseeker';
import {useDashboardCandidateAnalyticsApplications} from '@dashboard/_lib/hooks/use-dashboard-candidate-analytics-applications';
import {useDashboardCandidateExport} from '@dashboard/_lib/hooks/use-dashboard-candidate-export';
import {calculateGenderPercentages} from '@dashboard/_lib/utils/dashboard-applicants-analysis';

const DashboardCandidateGenderCard = (): React.ReactNode => {
	const {jobseekerData, isLoading: isJobseekerLoading} = useDashboardCandidateAnalyticsJobseeker();
	const {applicationsData, isLoading: isApplicationsLoading} = useDashboardCandidateAnalyticsApplications();
	const {exportCandidateData, loading: exportLoading} = useDashboardCandidateExport();
	const {job_seeker_analysis, total_candidate} = jobseekerData ?? {};
	const jobseekerGender = job_seeker_analysis?.gender;
	const applicationGender = applicationsData?.gender;
	const {malePercentage, femalePercentage, notSpecifiedPercentage} = calculateGenderPercentages({
		gender: jobseekerGender,
		total: total_candidate
	});

	const isLoading = isJobseekerLoading || isApplicationsLoading;

	return (
		<DashboardCandidateRegistrationGender
			malePercentage={malePercentage}
			femalePercentage={femalePercentage}
			notSpecifiedPercentage={notSpecifiedPercentage}
			jobseekerGender={jobseekerGender}
			applicationGender={applicationGender}
			onExport={() => exportCandidateData('registration_gender')}
			exportLoading={exportLoading}
			isLoading={isLoading}
		/>
	);
};

export default DashboardCandidateGenderCard;
