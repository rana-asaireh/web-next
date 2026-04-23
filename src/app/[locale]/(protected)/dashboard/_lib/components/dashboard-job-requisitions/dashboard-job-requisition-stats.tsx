import React from 'react';
import {Box, Flex, Group, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbStatisticCard} from '@bloovo/web-core/ui';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import DashboardYearSelect from '@dashboard/_lib/components/dashboard-year-select/dashboard-year-select';
import {useDashboardJobRequisitionsBudgeted} from '@dashboard/_lib/hooks/use-dashboard-job-requisitions-budgeted';

const DashboardJobRequisitionStats = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {budgetedData, isLoading} = useDashboardJobRequisitionsBudgeted();
	const {total_number_of_budgeted_vacancies_in_year, avg_days_to_approve, years_dropdown} = budgetedData ?? {};

	return (
		<Stack h="100%">
			<DashboardPrimarySectionCardWrapper
				headerChildren={
					<Group justify="space-between" align="center">
						<Text fw={700}>{t('budgeted_vacancies')}</Text>
						<DashboardYearSelect paramName="budgeted_year" years={years_dropdown} />
					</Group>
				}
			>
				<Box py="md">
					<KbStatisticCard
						label={t('no_of_budgeted_vacancies')}
						value={total_number_of_budgeted_vacancies_in_year?.toString() || '0'}
						isLoading={isLoading}
						bgInfoCard="primary.1"
					/>
				</Box>
			</DashboardPrimarySectionCardWrapper>

			<DashboardPrimarySectionCardWrapper
				headerChildren={<Text fw={700}>{t('average_time_approve_requisition')}</Text>}
			>
				<Flex pb={0} align="center" h="100%" mt="md">
					<Box w="100%">
						<KbStatisticCard
							label={t('time_to_approve_requisition')}
							value={Math.round(avg_days_to_approve || 0).toString()}
							isLoading={isLoading}
							bgInfoCard="primary.1"
						/>
					</Box>
				</Flex>
			</DashboardPrimarySectionCardWrapper>
		</Stack>
	);
};

export default DashboardJobRequisitionStats;
