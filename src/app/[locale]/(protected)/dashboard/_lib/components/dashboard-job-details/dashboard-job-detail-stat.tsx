'use client';

import React from 'react';
import KbAnalyticsCard from '@core-adapter/_lib/components/kb-analytics-card/kb-analytics-card';
import {useDashboardJobDetails} from '../../hooks/dashboard-job-details/use-dashboard-job-details';
import {DashboardJobDetailStatProps} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';

const DashboardJobDetailStat = ({label, icon, getValue}: DashboardJobDetailStatProps): React.ReactNode => {
	const {data, isLoading} = useDashboardJobDetails();

	return (
		<KbAnalyticsCard
			label={label}
			value={data ? getValue(data).toString() : '0'}
			icon={icon}
			iconPosition="right"
			iconSize={28}
			iconColor="primary.4"
			isLoading={isLoading}
			shadow="none"
		/>
	);
};

export default DashboardJobDetailStat;
