import React from 'react';
import {Box, Group, Stack, Text} from '@mantine/core';
import {DashboardCandidateGenderStatCardProps} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';

const DashboardCandidateGenderStatCard = ({
	label,
	value,
	icon: Icon,
	color,
	bgColor
}: DashboardCandidateGenderStatCardProps): React.ReactNode => (
	<Box p="md" bg={bgColor} bdrs="12px" h="100%">
		<Group wrap="nowrap" align="center" gap="xs">
			<Icon size={44} color={color} />
			<Stack gap={0}>
				<Text size="28px" fw={500} c="dark.9">
					{value}
				</Text>
				<Text>{label}</Text>
			</Stack>
		</Group>
	</Box>
);

export default DashboardCandidateGenderStatCard;
