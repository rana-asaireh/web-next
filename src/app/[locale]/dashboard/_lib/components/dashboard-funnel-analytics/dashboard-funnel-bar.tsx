'use client';

import {Box, Text} from '@mantine/core';
import {DashboardFunnelBarProps} from '@dashboard/_lib/models/dashboard-funnel-analytics.interface';
import {getFunnelBarBgColor, getFunnelBarTextColor} from '@dashboard/_lib/utils/dashboard-funnel-analytics';

const DashboardFunnelBar = ({item, index}: DashboardFunnelBarProps): React.ReactNode => {
	const barBgColor = getFunnelBarBgColor({index, order: item.order});
	const barTextColor = getFunnelBarTextColor({index, order: item.order});
	const barWidth = item.percentage > 0 ? item.percentage : 5;

	return (
		<Box
			bg={barBgColor}
			px="sm"
			h={52}
			w={`${barWidth}%`}
			miw={110}
			style={{
				borderRadius: '2px 6px 6px 2px',
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'center'
			}}
		>
			<Text fw={700} size="sm" c={barTextColor}>
				{item.count}
				{item.percentage > 0 ? ` (${item.percentage.toFixed(2)}%)` : ''}
			</Text>
			<Text size="sm" c={barTextColor}>
				{item.label}
			</Text>
		</Box>
	);
};

export default DashboardFunnelBar;
