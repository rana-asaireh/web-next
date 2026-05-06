import {Box, Text, useDirection} from '@mantine/core';
import {IDashboardFunnelBarProps} from '@dashboard/_lib/models/dashboard-funnel-analytics.interface';
import {getFunnelBarBgColor, getFunnelBarTextColor} from '@dashboard/_lib/utils/dashboard-funnel-analytics';

const DashboardFunnelBar = ({item, index, isLast}: IDashboardFunnelBarProps): React.ReactNode => {
	const {dir} = useDirection();
	const isRtl = dir === 'rtl';
	const barBgColor = getFunnelBarBgColor({index, order: item.order});
	const barTextColor = getFunnelBarTextColor({index, order: item.order});
	const barWidth = isLast ? 100 : item.percentage > 0 ? item.percentage : 5;

	return (
		<Box
			bg={barBgColor}
			px="sm"
			py="xs"
			mih={52}
			w={`${barWidth}%`}
			miw={110}
			style={{
				borderRadius: isLast ? '6px' : isRtl ? '6px 0 0 6px' : '0 6px 6px 0',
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
