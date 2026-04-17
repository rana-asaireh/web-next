'use client';

import {Box, Text, useDirection} from '@mantine/core';
import {DashboardFunnelBarProps} from '@dashboard/_lib/models/dashboard-funnel-analytics.interface';
import {getFunnelBarBgColor, getFunnelBarTextColor} from '@dashboard/_lib/utils/dashboard-funnel-analytics';

const DashboardFunnelBar = ({item, index}: DashboardFunnelBarProps): React.ReactNode => {
	const {dir} = useDirection();
	const isRtl = dir === 'rtl';
	const barBgColor = getFunnelBarBgColor({index, order: item.order});
	const barTextColor = getFunnelBarTextColor({index, order: item.order});
	const isJD = item.label === 'JD';
	const barWidth = isJD ? 100 : item.percentage > 0 ? item.percentage : 5;

	return (
		<Box
			bg={barBgColor}
			px="sm"
			py="xs"
			mih={52}
			w={`${barWidth}%`}
			miw={110}
			style={{
				borderRadius: isJD ? '6px' : isRtl ? '6px 0px 0px 6px' : '0px 6px 6px 0px',
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'center'
			}}
		>
			<Text fw={700} size="sm" c={barTextColor}>
				{item.count}
				{item.percentage > 0 ? ` (${item.percentage.toFixed(2)}%)` : ''}
			</Text>
			<Text size="sm" c={barTextColor} style={{wordBreak: 'break-word'}}>
				{item.label}
			</Text>
		</Box>
	);
};

export default DashboardFunnelBar;
