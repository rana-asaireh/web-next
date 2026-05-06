import React from 'react';
import {Card, SimpleGrid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import DashboardStatusMiniCard from '@dashboard/_lib/components/dashboard-job-requisitions/dashboard-status-mini-card';
import {IRequisitionStatusPanelProps} from '@dashboard/_lib/models/dashboard-job-requisitions.interface';

const RequisitionStatusPanel = ({stats, isLoading}: IRequisitionStatusPanelProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {approved, pending, rejected, on_hold, cancelled} = stats ?? {};

	return (
		<Card withBorder radius={0} bg="blue.0" py="lg" mih="100%">
			<SimpleGrid cols={2} mb="md">
				<DashboardStatusMiniCard label={t('approved')} value={approved} color="green" isLoading={isLoading} />
				<DashboardStatusMiniCard label={t('pending')} value={pending} color="yellow" isLoading={isLoading} />
				<DashboardStatusMiniCard label={t('rejected')} value={rejected} color="red" isLoading={isLoading} />
				<DashboardStatusMiniCard label={t('on_hold')} value={on_hold} color="primary" isLoading={isLoading} />
			</SimpleGrid>
			<DashboardStatusMiniCard label={t('cancelled')} value={cancelled} color="gray" isLoading={isLoading} />
		</Card>
	);
};

export default RequisitionStatusPanel;
