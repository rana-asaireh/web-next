'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {
	IElasticAggregation,
	DashboardApplicantsAnalysisSubProps
} from '@dashboard/_lib/models/dashboard-applicants-analysis.interface';
import {ApplicantsAnalysisType} from '@dashboard/_lib/models/dashboard-applicants-analysis.type';
import {useDashboardApplicantsAnalysis} from '@dashboard/_lib/hooks/use-dashboard-applicants-analysis';
import DashboardApplicantsAnalysisCard from './dashboard-applicants-analysis-card';
import DashboardApplicantsAnalysisGender from './dashboard-applicants-analysis-gender';

const DashboardApplicantsAnalysisSub = ({type}: DashboardApplicantsAnalysisSubProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {applicantsAnalysisData, isLoading} = useDashboardApplicantsAnalysis();
	const percentages = applicantsAnalysisData?.percentages;
	const applications = percentages?.applications;
	const total = percentages?.total || 0;

	if (type === 'gender') {
		const genderObj = applications?.gender;
		const maleCount = genderObj?.male?.doc_count || 0;
		const femaleCount = genderObj?.female?.doc_count || 0;
		const notSpecifiedCount = genderObj?.not_specified?.doc_count || 0;
		const totalGenderCount = maleCount + femaleCount + notSpecifiedCount;

		return (
			<DashboardApplicantsAnalysisGender
				malePercentage={totalGenderCount > 0 ? (maleCount / totalGenderCount) * 100 : 0}
				femalePercentage={totalGenderCount > 0 ? (femaleCount / totalGenderCount) * 100 : 0}
				notSpecifiedPercentage={totalGenderCount > 0 ? (notSpecifiedCount / totalGenderCount) * 100 : 0}
				isLoading={isLoading}
			/>
		);
	}

	const dataMap: Record<Exclude<ApplicantsAnalysisType, 'gender'>, IElasticAggregation | undefined> = {
		country: applications?.country,
		city: applications?.city,
		nationality: applications?.nationality,
		age_group: applications?.age_group,
		education: applications?.education
	};

	const titleMap: Record<Exclude<ApplicantsAnalysisType, 'gender'>, string> = {
		country: t('by_country'),
		city: t('by_city'),
		nationality: t('by_nationality'),
		age_group: t('by_age_groups'),
		education: t('by_education_background')
	};

	return (
		<DashboardApplicantsAnalysisCard
			title={titleMap[type]}
			data={dataMap[type]}
			total={total}
			isLoading={isLoading}
		/>
	);
};

export default DashboardApplicantsAnalysisSub;
