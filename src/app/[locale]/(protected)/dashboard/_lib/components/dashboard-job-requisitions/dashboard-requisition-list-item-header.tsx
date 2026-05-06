import React from 'react';
import {Flex, Group, SimpleGrid, Stack, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {IRequisitionCalculationDoc} from '@dashboard/_lib/models/dashboard.interface';
import {formatDaysString} from '@dashboard/_lib/utils/dashboard-job-requisitions';
import {formatDate} from '@bloovo/web-core/utils';

const DashboardRequisitionListItemHeader = ({doc}: {doc: IRequisitionCalculationDoc}): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale().toUpperCase();
	const {job_post, total_time_to_approve} = doc ?? {};
	const {basic_details, extra_details} = job_post ?? {};
	const {start_date, expiry_date} = extra_details ?? {};

	return (
		<SimpleGrid cols={{base: 1, sm: 2, lg: 4}} spacing="xl">
			<Flex align="center">
				<Text fw={500}>{basic_details?.title}</Text>
			</Flex>
			<Stack gap="0">
				<Text fw={500}>{t('days_to_approve')}</Text>
				<Group gap={4} align="baseline">
					<Text>{formatDaysString({days: total_time_to_approve})}</Text>
					<Text>{t('days')}</Text>
				</Group>
			</Stack>
			<Stack gap="0">
				<Text fw={500}>{t('start_date')}</Text>
				<Text>{start_date ? formatDate({dateString: extra_details.start_date, locale}) : '-'}</Text>
			</Stack>
			<Stack gap="0">
				<Text fw={500}>{t('end_date')}</Text>
				<Text>{expiry_date ? formatDate({dateString: extra_details.expiry_date, locale}) : '-'}</Text>
			</Stack>
		</SimpleGrid>
	);
};

export default DashboardRequisitionListItemHeader;
