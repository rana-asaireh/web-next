import React from 'react';
import {Card, Skeleton, Stack, Text} from '@mantine/core';
import {IDashboardStatusMiniCardProps} from '@dashboard/_lib/models/dashboard-job-requisitions.interface';

const DashboardStatusMiniCard = ({label, value, color, isLoading}: IDashboardStatusMiniCardProps): React.ReactNode => (
	<Card p="sm" withBorder={false}>
		<Stack gap="0">
			<Text component="span" fw={700} c={`${color}.6`} fz="lg">
				{isLoading ? <Skeleton h={24} w={30} /> : (value ?? 0)}
			</Text>
			<Text fw={500}>{label}</Text>
		</Stack>
	</Card>
);

export default DashboardStatusMiniCard;
