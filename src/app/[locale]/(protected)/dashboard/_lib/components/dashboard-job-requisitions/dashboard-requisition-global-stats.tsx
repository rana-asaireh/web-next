'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useSearchParams} from 'next/navigation';
import {useDashboardJobRequisitionsCalculation} from '@dashboard/_lib/hooks/use-dashboard-job-requisitions-calculation';
import {JOB_REQUISITION_TIME_TYPES} from '@dashboard/_lib/constants/constants';
import DashboardApproverStatCard from '@dashboard/_lib/components/dashboard-job-requisitions/dashboard-approver-stat-card';

const DashboardRequisitionGlobalStats = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const searchParams = useSearchParams();
	const {calculationData, isLoading} = useDashboardJobRequisitionsCalculation();
	const {average_days_to_approve, fastest_approver, slowest_approver} = calculationData ?? {};
	const selectedJobsType = searchParams.get('selectedJobsType');

	if (selectedJobsType === JOB_REQUISITION_TIME_TYPES.SINGLE_JOBS) {
		return null;
	}

	return (
		<SimpleGrid cols={{base: 1, lg: 3}}>
			<DashboardApproverStatCard
				title={t('days_to_approve')}
				days={average_days_to_approve}
				unit={t('days')}
				isLoading={isLoading}
			/>
			<DashboardApproverStatCard
				title={t('fastest_approver')}
				name={fastest_approver?.approver?.full_name}
				days={fastest_approver?.took}
				unit={t('days')}
				subLabel={t('avg_time_approve_job')}
				valueColor="danger"
				isLoading={isLoading}
			/>
			<DashboardApproverStatCard
				title={t('slowest_approver')}
				name={slowest_approver?.approver?.full_name}
				days={slowest_approver?.took}
				unit={t('days')}
				subLabel={t('avg_time_approve_job')}
				valueColor="danger"
				isLoading={isLoading}
			/>
		</SimpleGrid>
	);
};

export default DashboardRequisitionGlobalStats;
