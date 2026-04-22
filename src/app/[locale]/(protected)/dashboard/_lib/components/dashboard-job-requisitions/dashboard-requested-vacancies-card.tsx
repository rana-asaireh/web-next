'use client';

import React from 'react';
import {Grid, Group, Text, useDirection} from '@mantine/core';
import {useTranslations} from 'next-intl';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import DashboardYearSelect from '@dashboard/_lib/components/dashboard-year-select/dashboard-year-select';
import {useDashboardJobRequisitionsRequested} from '@dashboard/_lib/hooks/use-dashboard-job-requisitions-requested';
import {DIRECTIONS} from '@bloovo/web-core/constants';
import RequisitionCountCard from './requisition-count-card';
import RequisitionStatusPanel from './requisition-status-panel';

const DashboardRequestedVacanciesCard = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {requestedStatsData, isLoading} = useDashboardJobRequisitionsRequested();
	const {total_number_of_requisitions, avg_time_to_publish, years_dropdown, stats} = requestedStatsData ?? {};
	const {dir} = useDirection();
	const isRTL = dir === DIRECTIONS.RTL;

	return (
		<DashboardPrimarySectionCardWrapper
			headerChildren={
				<Group justify="space-between" align="center">
					<Text fw={700}>{t('requested_vacancies')}</Text>
					<DashboardYearSelect paramName="requested_year" years={years_dropdown} />
				</Group>
			}
		>
			<Grid gutter={0} mt="md">
				<Grid.Col span={{base: 12, md: 7}} mb="auto">
					<RequisitionCountCard
						total={total_number_of_requisitions}
						avgTimeToPublish={avg_time_to_publish}
						isLoading={isLoading}
						isRTL={isRTL}
					/>
				</Grid.Col>
				<Grid.Col span={{base: 12, md: 5}}>
					<RequisitionStatusPanel stats={stats} isLoading={isLoading} />
				</Grid.Col>
			</Grid>
		</DashboardPrimarySectionCardWrapper>
	);
};

export default DashboardRequestedVacanciesCard;
