'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import DashboardApplicantsAnalysisCard from '@dashboard/_lib/components/dashboard-applicants-analysis/dashboard-applicants-analysis-card';
import {useDashboardJobRequisitionBreakdown} from '@dashboard/_lib/hooks/use-dashboard-job-requisition-breakdown';
import {IElasticAggregation} from '@dashboard/_lib/models/dashboard-applicants-analysis.interface';
import {TBreakdownType} from '@dashboard/_lib/models/dashboard-job-requisitions.interface';
import {mergeNestedAggregationBuckets} from '@dashboard/_lib/utils/dashboard-job-requisitions.utils';
import {BREAKDOWN_TITLE_KEY_MAP} from '@dashboard/_lib/constants/dashboard-job-requisitions.constants';

const DashboardRequisitionBreakdownCard = ({type}: {type: TBreakdownType}): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {breakdownData, isLoading} = useDashboardJobRequisitionBreakdown();
	const {org_structure, country, budgeted_salary, job_analysis} = breakdownData ?? {};
	const total = job_analysis?.total?.all_jobs || 0;

	const resolveData = (): IElasticAggregation => {
		if (type === 'org_structure') return mergeNestedAggregationBuckets({items: org_structure});
		if (type === 'country') return mergeNestedAggregationBuckets({items: country});

		return {buckets: budgeted_salary || []};
	};

	return (
		<DashboardApplicantsAnalysisCard
			title={t(BREAKDOWN_TITLE_KEY_MAP[type])}
			data={resolveData()}
			total={total}
			isLoading={isLoading}
		/>
	);
};

export default DashboardRequisitionBreakdownCard;
