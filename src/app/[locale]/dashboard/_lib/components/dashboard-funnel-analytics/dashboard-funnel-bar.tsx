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
			px="xs"
			py={6}
			style={{width: `${barWidth}%`, minWidth: 90, borderRadius: '2px 6px 6px 2px'}}
		>
			<Text fw={700} size="xs" c={barTextColor} lh={1.3}>
				{item.count}
				{item.percentage > 0 ? ` (${item.percentage.toFixed(2)}%)` : ''}
			</Text>
			<Text size="xs" c={barTextColor} lh={1.3}>
				{item.label}
			</Text>
		</Box>
	);
};

export default DashboardFunnelBar;
