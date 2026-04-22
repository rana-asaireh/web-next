import React from 'react';
import {Card, Flex, Group, Skeleton, Stack, Text} from '@mantine/core';
import {formatDaysString} from '@dashboard/_lib/utils/dashboard-job-requisitions.utils';
import {IDashboardApproverStatCardProps} from '@dashboard/_lib/models/dashboard-job-requisitions.interface';

const DashboardApproverStatCard = ({
	title,
	name,
	days,
	unit,
	subLabel,
	valueColor,
	bg,
	isLoading
}: IDashboardApproverStatCardProps): React.ReactNode => (
	<Card bg={bg} radius="lg" p={0} withBorder={false}>
		<Flex align="center" p="md" mih="100px">
			{name ? (
				<Group justify="space-between" align="center" w="100%">
					<Stack gap="xs">
						<Text size="sm" fw={500}>
							{title}
						</Text>
						{isLoading ? <Skeleton h={18} w={120} mt={4} /> : <Text fw={500}>{name}</Text>}
					</Stack>
					<Stack gap="sm" align="flex-end">
						{isLoading ? (
							<Skeleton h={18} w={80} />
						) : (
							<Text c={valueColor}>
								{formatDaysString({days})} {unit}
							</Text>
						)}
						{subLabel && <Text size="14px">{subLabel}</Text>}
					</Stack>
				</Group>
			) : (
				<Stack gap={4} w="100%">
					<Text size="sm" fw={500}>
						{title}
					</Text>
					{isLoading ? (
						<Skeleton h={28} w="50%" />
					) : (
						<Group gap={4} align="baseline">
							<Text fz="18px">{formatDaysString({days})}</Text>
							<Text fz="18px">{unit}</Text>
						</Group>
					)}
				</Stack>
			)}
		</Flex>
	</Card>
);

export default DashboardApproverStatCard;
