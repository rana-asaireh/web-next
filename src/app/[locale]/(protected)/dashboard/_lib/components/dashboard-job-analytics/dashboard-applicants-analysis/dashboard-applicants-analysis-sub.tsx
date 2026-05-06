'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {IDashboardApplicantsAnalysisSubProps} from '@dashboard/_lib/models/dashboard-applicants-analysis.interface';
import {useDashboardApplicantsAnalysis} from '@dashboard/_lib/hooks/use-dashboard-applicants-analysis';
import {
	calculateGenderPercentages,
	getApplicantsAnalysisDataByType,
	APPLICANTS_ANALYSIS_TITLE_KEYS
} from '@dashboard/_lib/utils/dashboard-applicants-analysis';
import DashboardApplicantsAnalysisCard from './dashboard-applicants-analysis-card';
import DashboardApplicantsAnalysisGender from './dashboard-applicants-analysis-gender';

const DashboardApplicantsAnalysisSub = ({type}: IDashboardApplicantsAnalysisSubProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {applicantsAnalysisData, isLoading} = useDashboardApplicantsAnalysis();
	const {total = 0, applications} = applicantsAnalysisData?.percentages ?? {};

	if (type === 'gender') {
		const {malePercentage, femalePercentage, notSpecifiedPercentage} = calculateGenderPercentages({
			gender: applications?.gender
		});

		return (
			<DashboardApplicantsAnalysisGender
				malePercentage={malePercentage}
				femalePercentage={femalePercentage}
				notSpecifiedPercentage={notSpecifiedPercentage}
				isLoading={isLoading}
			/>
		);
	}

	return (
		<DashboardApplicantsAnalysisCard
			title={t(APPLICANTS_ANALYSIS_TITLE_KEYS[type])}
			data={getApplicantsAnalysisDataByType({applications, type})}
			total={total}
			isLoading={isLoading}
		/>
	);
};

export default DashboardApplicantsAnalysisSub;
