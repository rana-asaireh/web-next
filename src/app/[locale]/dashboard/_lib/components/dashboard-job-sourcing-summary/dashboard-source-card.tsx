'use client';

import {Paper, Group, ThemeIcon, Stack, Text, Skeleton} from '@mantine/core';
import {DashboardSourceCardProps} from '@dashboard/_lib/models/dashboard-job-sources.interface';

const DashboardSourceCard = ({
	source,
	count,
	Icon,
	color = 'blue',
	isLoading
}: DashboardSourceCardProps): React.ReactNode => {
	return (
		<Paper withBorder radius="md" p="md" bg="white" h="100%">
			<Group wrap="nowrap" align="center" gap="lg">
				{!isLoading ? (
					<ThemeIcon size={56} radius="md" color={color} variant="filled">
						<Icon size={32} stroke={1.5} />
					</ThemeIcon>
				) : (
					<Skeleton w={56} h={56} radius="md" />
				)}

				<Stack gap={0}>
					{!isLoading ? (
						<>
							<Text fw={700} fz={28} lh={1.2} c="dark.9">
								{count}
							</Text>
							<Text fz="xs" c="dimmed" tt="capitalize">
								{source}
							</Text>
						</>
					) : (
						<>
							<Skeleton h={28} w={40} mb={4} />
							<Skeleton h={14} w={60} />
						</>
					)}
				</Stack>
			</Group>
		</Paper>
	);
};

export default DashboardSourceCard;
