import React from 'react';
import {Box, Card, Divider, Group, Skeleton, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconChevronsLeft, IconChevronsRight} from '@tabler/icons-react';
import {KbStatisticCard} from '@bloovo/web-core/ui';
import {IRequisitionCountCardProps} from '@dashboard/_lib/models/dashboard-job-requisitions.interface';

const RequisitionCountCard = ({
	total,
	avgTimeToPublish,
	isLoading,
	isRTL
}: IRequisitionCountCardProps): React.ReactNode => {
	const t = useTranslations('dashboard');

	return (
		<Stack>
			<Card
				withBorder
				radius={0}
				bg="blue.0"
				py="md"
				mih="100%"
				style={{borderStartStartRadius: '4px', borderEndStartRadius: '4px'}}
			>
				<Group justify="space-between" align="center">
					<Stack h="100%">
						<Text component="div" fw={500} fz={31}>
							{isLoading ? <Skeleton h={36} w={60} /> : (total ?? 0)}
						</Text>
						<Text fw={500}>{t('no_of_requested_jobs')}</Text>
					</Stack>
					{!isRTL ? (
						<IconChevronsRight stroke={0.8} size={50} color="var(--mantine-color-primary-filled)" />
					) : (
						<IconChevronsLeft stroke={0.8} size={50} color="var(--mantine-color-primary-filled)" />
					)}
				</Group>
			</Card>
			<Text fw={700} size="sm">
				{t('average_time_to_publish_job')}
			</Text>
			<Divider mt="2px" />
			<Box pe="md" mt="sm">
				<KbStatisticCard
					label={t('time_to_publish_job_initial_requisition')}
					value={Math.round(avgTimeToPublish || 0).toString()}
					isLoading={isLoading}
					bgInfoCard="primary.1"
				/>
			</Box>
		</Stack>
	);
};

export default RequisitionCountCard;
