import React from 'react';
import {SimpleGrid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import DashboardApproverStatCard from '@dashboard/_lib/components/dashboard-job-requisitions/dashboard-approver-stat-card';
import {IRequisitionApproverStatsProps} from '@dashboard/_lib/models/dashboard-job-requisitions.interface';

const DashboardRequisitionApproverStats = ({
	fastestApprover,
	slowestApprover
}: IRequisitionApproverStatsProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {approver, took: fastestTook} = fastestApprover ?? {};
	const {approver: slowset, took: slowestTook} = slowestApprover ?? {};
	const fastestName = approver?.full_name;
	const slowestName = slowset?.full_name;

	return (
		<SimpleGrid cols={{base: 1, md: 2}}>
			{fastestApprover && (
				<DashboardApproverStatCard
					title={t('fastest_approver')}
					name={fastestName}
					days={fastestTook}
					unit={t('days')}
					subLabel={t('avg_time_approve_job')}
					valueColor="green.6"
					bg="green.0"
				/>
			)}
			{slowestApprover && (
				<DashboardApproverStatCard
					title={t('slowest_approver')}
					name={slowestName}
					days={slowestTook}
					unit={t('days')}
					subLabel={t('avg_time_approve_job')}
					valueColor="red.6"
					bg="red.0"
				/>
			)}
		</SimpleGrid>
	);
};

export default DashboardRequisitionApproverStats;
