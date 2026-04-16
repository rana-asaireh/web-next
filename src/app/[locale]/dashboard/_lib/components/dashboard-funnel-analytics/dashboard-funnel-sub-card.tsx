'use client';

import {Box, Card, Text} from '@mantine/core';
import {DashboardFunnelSubCardProps} from '@dashboard/_lib/models/dashboard-funnel-analytics.interface';

const DashboardFunnelSubCard = ({title, children}: DashboardFunnelSubCardProps): React.ReactNode => (
	<Card withBorder shadow="sm" radius="md" p={0} flex={1} h="100%" style={{minWidth: 0, overflow: 'visible'}}>
		<Box p="md" style={{borderBottom: '1px solid var(--mantine-color-gray-2)'}}>
			<Text fw={700} size="sm" c="dark.7">
				{title}
			</Text>
		</Box>
		<Box p="md">{children}</Box>
	</Card>
);

export default DashboardFunnelSubCard;
