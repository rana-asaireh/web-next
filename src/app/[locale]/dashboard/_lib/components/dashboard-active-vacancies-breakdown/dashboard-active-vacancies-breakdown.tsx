'use client';

import React, {useState} from 'react';
import {Card, Stack, Text, Title, Skeleton} from '@mantine/core';
import DashboardIconInfoCard from '@locale/dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {IconUser, IconUserFilled} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {formatNumber} from '@bloovo/web-core/utils';
import {useDashboardJobDetails} from '@locale/dashboard/_lib/components/dashboard-job-details/hooks/use-dashboard-job-details';
import DashboardAnalyticsModal from '@locale/dashboard/_lib/components/dashboard-analytics-modal/dashboard-analytics-modal';
import {jobDetailsSchema} from '@dashboard/_lib/utils/analytics-modal-schemas/job-details-schema';
import {
	DASHBOARD_JOB_STATUS,
	DASHBOARD_JOB_SECTIONS
} from '@dashboard/_lib/constants/dashboard-analytics-modal.constants';

const DashboardActiveVacanciesBreakdown = (): React.JSX.Element => {
	const t = useTranslations('dashboard');
	const {data, isLoading} = useDashboardJobDetails();
	const [modalOpen, setModalOpen] = useState(false);

	const activeVacancies = data?.job_analysis?.active_vacancies_breakdown;

	return (
		<Stack h="100%">
			<Card bg="primary.1" p="md" bdrs="lg" style={{cursor: 'pointer'}} onClick={() => setModalOpen(true)}>
				<Stack gap={0}>
					<Title order={2} fw="normal" c="dark.9">
						{isLoading ? (
							<Skeleton h={32} w="100%" mb="sm" />
						) : (
							formatNumber({value: activeVacancies?.number_of_vacancies})
						)}
					</Title>
					<Text size="sm" fw="bold" c="dark.9">
						{t('no_of_vacancies')}
					</Text>
				</Stack>
			</Card>
			<Stack>
				<DashboardIconInfoCard
					title={t('filled_vacancies_v1')}
					value={activeVacancies?.closed_vacancies?.toString()}
					Icon={IconUserFilled}
					colorIcon="green.6"
					bgIcon="green.1"
					isLoading={isLoading}
				/>
				<DashboardIconInfoCard
					title={t('unfilled_vacancies')}
					value={activeVacancies?.open_vacancies?.toString()}
					Icon={IconUser}
					colorIcon="blue.6"
					bgIcon="blue.1"
					isLoading={isLoading}
				/>
			</Stack>

			<DashboardAnalyticsModal
				schema={jobDetailsSchema}
				params={{
					jobStatus: DASHBOARD_JOB_STATUS.PUBLISHED_ACTIVE,
					jobSection: DASHBOARD_JOB_SECTIONS.JOB_VACANCY_STATS,
					title: t('active_vacancies_breakdown_v2')
				}}
				opened={modalOpen}
				onClose={() => setModalOpen(false)}
			/>
		</Stack>
	);
};

export default DashboardActiveVacanciesBreakdown;
