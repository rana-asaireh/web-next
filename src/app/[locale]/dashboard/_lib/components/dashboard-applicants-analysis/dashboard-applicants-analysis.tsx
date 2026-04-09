'use client';

import React from 'react';
import {Grid, GridCol, Progress, SimpleGrid, Skeleton, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useDashboardApplicantsAnalysis} from './hooks/use-dashboard-applicants-analysis';
import DashboardApplicantsAnalysisCard from './dashboard-applicants-analysis-card';
import DashboardApplicantsAnalysisGender from './dashboard-applicants-analysis-gender';
import {KbNoResult} from '@bloovo/web-core/ui';

const DashboardApplicantsAnalysis = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {applicantsAnalysisData, isLoading} = useDashboardApplicantsAnalysis();
	const applications = applicantsAnalysisData?.percentages?.applications;
	const total = applicantsAnalysisData?.percentages?.total || 0;
	const {gender, country, city, nationality, age_group, education} = applications || {};

	const maleCount = gender?.male?.doc_count || 0;
	const femaleCount = gender?.female?.doc_count || 0;
	const notSpecifiedCount = gender?.not_specified?.doc_count || 0;
	const totalGenderCount = maleCount + femaleCount + notSpecifiedCount;
	const malePercentage = totalGenderCount > 0 ? (maleCount / totalGenderCount) * 100 : 0;
	const femalePercentage = totalGenderCount > 0 ? (femaleCount / totalGenderCount) * 100 : 0;
	const notSpecifiedGenderPercentage = totalGenderCount > 0 ? (notSpecifiedCount / totalGenderCount) * 100 : 0;

	if (isLoading) {
		return (
			<Grid gutter="xl">
				{[...Array(6)].map((_, index) => (
					<GridCol key={index} span={{base: 12, md: 4}}>
						<Stack gap="xs">
							<Skeleton h={16} w="50%" radius="xs" />
							{[...Array(3)].map((_, barIndex) => (
								<Progress key={barIndex} value={0} striped animated />
							))}
						</Stack>
					</GridCol>
				))}
			</Grid>
		);
	}

	if (!applications) {
		return <KbNoResult label={t('no_available_data')} />;
	}

	return (
		<SimpleGrid cols={{base: 1, sm: 2, lg: 3}}>
			<DashboardApplicantsAnalysisCard
				title={t('by_country')}
				data={country}
				total={total}
				isLoading={isLoading}
			/>
			<DashboardApplicantsAnalysisCard title={t('by_city')} data={city} total={total} isLoading={isLoading} />
			<DashboardApplicantsAnalysisCard
				title={t('by_nationality')}
				data={nationality}
				total={total}
				isLoading={isLoading}
			/>
			<DashboardApplicantsAnalysisCard
				title={t('by_age_groups')}
				data={age_group}
				total={total}
				isLoading={isLoading}
			/>
			<DashboardApplicantsAnalysisCard
				title={t('by_education_background')}
				data={education}
				total={total}
				isLoading={isLoading}
			/>
			<DashboardApplicantsAnalysisGender
				malePercentage={malePercentage}
				femalePercentage={femalePercentage}
				notSpecifiedPercentage={notSpecifiedGenderPercentage}
				isLoading={isLoading}
			/>
		</SimpleGrid>
	);
};

export default DashboardApplicantsAnalysis;
