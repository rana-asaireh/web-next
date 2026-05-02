'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import DashboardApplicantsAnalysisCard from '@dashboard/_lib/components/dashboard-job-analytics/dashboard-applicants-analysis/dashboard-applicants-analysis-card';
import {useDashboardJobRequisitionBreakdown} from '@dashboard/_lib/hooks/use-dashboard-job-requisition-breakdown';
import {mergeNestedAggregationBuckets} from '@dashboard/_lib/utils/dashboard-job-requisitions';

const DashboardRequisitionBreakdown = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {breakdownData, isLoading} = useDashboardJobRequisitionBreakdown();
	const {org_structure, country, budgeted_salary, job_analysis} = breakdownData ?? {};
	const total = job_analysis?.total?.all_jobs || 0;

	return (
		<SimpleGrid cols={{base: 1, sm: 2, lg: 3}} mah="fit-content">
			<DashboardApplicantsAnalysisCard
				title={t('by_org_structure')}
				data={mergeNestedAggregationBuckets({items: org_structure})}
				total={total}
				isLoading={isLoading}
			/>
			<DashboardApplicantsAnalysisCard
				title={t('by_country')}
				data={mergeNestedAggregationBuckets({items: country})}
				total={total}
				isLoading={isLoading}
			/>
			<DashboardApplicantsAnalysisCard
				title={t('by_budgeted_salary')}
				data={{buckets: budgeted_salary || []}}
				total={total}
				isLoading={isLoading}
			/>
		</SimpleGrid>
	);
};

export default DashboardRequisitionBreakdown;
