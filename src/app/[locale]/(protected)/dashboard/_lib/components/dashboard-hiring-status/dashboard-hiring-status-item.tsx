'use client';

import React from 'react';
import {Card, Group, Text, Box, Skeleton} from '@mantine/core';
import {DashboardHiringStatusItemProps} from '@dashboard/_lib/models/dashboard-hiring-status.interface';

const DashboardHiringStatusItem = ({
	count,
	label,
	isLoading,
	onClick
}: DashboardHiringStatusItemProps): React.ReactNode => {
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
		<Card
			withBorder={false}
			radius="md"
			p="md"
			bg="gray.0"
			onClick={onClick}
			style={onClick ? {cursor: 'pointer'} : undefined}
		>
			<Group gap="md" align="center">
				<Box
					bg="primary.0"
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						minWidth: 72,
						minHeight: 60,
						borderRadius: 8
					}}
				>
					<Text fw={600} size="xl" c="dark.8">
						{count}
					</Text>
				</Box>
				<Text size="sm" fw={500} c="dark.7">
					{label}
				</Text>
			</Group>
		</Card>
	);
};

export default DashboardHiringStatusItem;
