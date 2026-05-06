import {INestedAggregationItem} from '@dashboard/_lib/models/dashboard-job-requisitions.interface';
import {IElasticAggregation} from '@dashboard/_lib/models/dashboard-applicants-analysis.interface';
import React from 'react';
import DashboardJobRequisitionStats from '@dashboard/_lib/components/dashboard-job-requisitions/dashboard-job-requisition-stats';
import DashboardRequestedVacanciesCard from '@dashboard/_lib/components/dashboard-job-requisitions/dashboard-requested-vacancies-card';
import DashboardRequisitionGlobalStats from '@dashboard/_lib/components/dashboard-job-requisitions/dashboard-requisition-global-stats';
import DashboardRequisitionTimeStepperList from '@dashboard/_lib/components/dashboard-job-requisitions/dashboard-requisition-time-stepper-list';
import DashboardRequisitionBreakdownCard from '@dashboard/_lib/components/dashboard-job-requisitions/dashboard-requisition-breakdown-card';

export const getDashboardJobRequisitionsComponentMap = (): Record<string, React.ReactNode> => ({
	'requisition-stats': <DashboardJobRequisitionStats />,
	'requested-vacancies': <DashboardRequestedVacanciesCard />,
	'requisition-global-stats': <DashboardRequisitionGlobalStats />,
	'requisition-stepper-list': <DashboardRequisitionTimeStepperList />,
	'breakdown-org-structure': <DashboardRequisitionBreakdownCard type="org_structure" />,
	'breakdown-country': <DashboardRequisitionBreakdownCard type="country" />,
	'breakdown-budgeted-salary': <DashboardRequisitionBreakdownCard type="budgeted_salary" />
});

export const formatDaysString = ({days}: {days?: number}): string => {
	return (days ?? 0).toFixed(2);
};

export const mergeNestedAggregationBuckets = ({
	items
}: {
	items: INestedAggregationItem[] | undefined;
}): IElasticAggregation => ({
	buckets: items?.flatMap(({value}) => value?.buckets || []) ?? []
});

export const mapYearsToOptions = ({
	years
}: {
	years?: (string | number)[];
}): Array<{id: string; value: string; label: string}> =>
	(years ?? []).map((year) => ({id: String(year), value: String(year), label: String(year)}));

export const getStepperArrowClipPath = ({isRtl, index}: {isRtl: boolean; index: number}): string => {
	const isFirst = index === 0;

	if (isRtl) {
		return isFirst
			? 'polygon(10% 0%, 100% 0%, 100% 100%, 10% 100%, 0% 50%)'
			: 'polygon(100% 0%, 90% 50%, 100% 100%, 10% 100%, 0% 50%, 10% 0%)';
	}

	return isFirst
		? 'polygon(0% 0%, 90% 0%, 100% 50%, 90% 100%, 0% 100%)'
		: 'polygon(0% 0%, 10% 50%, 0% 100%, 90% 100%, 100% 50%, 90% 0%)';
};

export const resolveJobRequisitionCalculationParams = ({
	searchParams
}: {
	searchParams?: URLSearchParams | null;
}): Record<string, string> => {
	return Object.fromEntries(
		Array.from(searchParams?.entries() || []).filter(([key]) => key !== 'selectedJobsType' && key !== 'job_post')
	);
};
