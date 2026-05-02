import React from 'react';
import {useTranslations} from 'next-intl';
import DashboardApplicantsAnalysisCard from '@dashboard/_lib/components/dashboard-job-analytics/dashboard-applicants-analysis/dashboard-applicants-analysis-card';
import {useDashboardCandidateAnalyticsJobseeker} from '@dashboard/_lib/hooks/use-dashboard-candidate-analytics-jobseeker';
import {CANDIDATE_ANALYSIS_TITLE_KEY_MAP} from '@dashboard/_lib/constants/dashboard-candidate-analytics.constants';
import {IDashboardCandidateAnalysisCardProps} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';
import {getAggregationBuckets} from '@dashboard/_lib/utils/dashboard-candidate-analytics';

const DashboardCandidateAnalysisCard = ({type}: IDashboardCandidateAnalysisCardProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {jobseekerData, isLoading} = useDashboardCandidateAnalyticsJobseeker();
	const {job_seeker_analysis, total_candidate} = jobseekerData ?? {};
	const rawData = job_seeker_analysis?.[type] ?? [];
	const total = total_candidate ?? 0;
	const buckets = getAggregationBuckets({rawData});

	return (
		<DashboardApplicantsAnalysisCard
			title={t(CANDIDATE_ANALYSIS_TITLE_KEY_MAP[type])}
			data={{buckets}}
			total={total}
			isLoading={isLoading}
		/>
	);
};

export default DashboardCandidateAnalysisCard;
