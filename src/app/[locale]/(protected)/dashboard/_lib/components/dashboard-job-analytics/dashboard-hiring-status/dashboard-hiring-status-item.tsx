import React from 'react';
import {Card, Group, Text, Box, Skeleton} from '@mantine/core';
import {IDashboardHiringStatusItemProps} from '@dashboard/_lib/models/dashboard-hiring-status.interface';

const DashboardHiringStatusItem = ({
	count,
	label,
	isLoading,
	isUnsuccessful,
	isSuccessful,
	onClick
}: IDashboardHiringStatusItemProps): React.ReactNode => {
	if (isLoading) {
		return (
			<Card withBorder={false} radius="md" p="md" bg="gray.0">
				<Group gap="md" align="center">
					<Skeleton h={60} w={80} radius="md" />
					<Skeleton h={16} w={100} radius="xs" />
				</Group>
			</Card>
		);
	}

	return (
		<Card withBorder={false} radius="md" p="md" onClick={onClick} style={onClick ? {cursor: 'pointer'} : undefined}>
			<Group gap="sm" align="center">
				<Box
					bg={isUnsuccessful ? 'red.0' : isSuccessful ? 'green.0' : 'primary.1'}
					miw={127}
					mih={77}
					bdrs="lg"
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center'
					}}
				>
					<Text fw="normal" size="34px" c={isUnsuccessful ? 'danger' : isSuccessful ? 'success' : 'dark.8'}>
						{count}
					</Text>
				</Box>
				<Text fw="normal" c="dark.7">
					{label}
				</Text>
			</Group>
		</Card>
	);
};

export default DashboardHiringStatusItem;
