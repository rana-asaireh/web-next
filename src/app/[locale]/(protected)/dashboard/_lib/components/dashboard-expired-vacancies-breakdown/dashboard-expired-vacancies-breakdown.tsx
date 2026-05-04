'use client';

import React, {useState} from 'react';
import {Card, Stack, Text, Title, Skeleton} from '@mantine/core';
import DashboardIconInfoCard from '@dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {IconCircleCheckFilled, IconUserPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {formatNumber} from '@bloovo/web-core/utils';
import {useDashboardJobDetails} from '@dashboard/_lib/hooks/dashboard-job-details/use-dashboard-job-details';
import DashboardAnalyticsModal from '@dashboard/_lib/components/dashboard-analytics-modal/dashboard-analytics-modal';
import {jobDetailsSchema} from '@dashboard/_lib/utils/analytics-modal-schemas/dashboard-job-details-modal';
import {
	DASHBOARD_JOB_STATUS,
	DASHBOARD_JOB_SECTIONS
} from '@dashboard/_lib/constants/dashboard-jobs-analytics.constants';

const DashboardExpiredVacanciesBreakdown = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {data, isLoading} = useDashboardJobDetails();
	const [modalOpen, setModalOpen] = useState(false);
	const expiredVacancies = data?.job_analysis?.expired_vacancies_breakdown;
	const {number_of_vacancies, closed_vacancies, open_vacancies} = expiredVacancies ?? {};

	return (
		<Stack h="100%">
			<Card bg="#fff0f0" p="md" bdrs="lg" style={{cursor: 'pointer'}} onClick={() => setModalOpen(true)}>
				<Stack gap={0}>
					<Title order={2} fw="normal" c="red.4">
						{isLoading ? <Skeleton h={32} w="100%" mb="sm" /> : formatNumber({value: number_of_vacancies})}
					</Title>
					<Text size="sm" fw="bold" c="dark.9">
						{t('no_of_expired_vacancies_label')}
					</Text>
				</Stack>
			</Card>
			<Stack>
				<DashboardIconInfoCard
					title={t('vacancies_hired_for')}
					value={closed_vacancies?.toString()}
					Icon={IconCircleCheckFilled}
					colorIcon="green.6"
					bgIcon="green.1"
					isLoading={isLoading}
				/>
				<DashboardIconInfoCard
					title={t('vacancies_still_vacant')}
					value={open_vacancies?.toString()}
					Icon={IconUserPlus}
					colorIcon="primary"
					bgIcon="primary.1"
					isLoading={isLoading}
				/>
			</Stack>

			<DashboardAnalyticsModal
				schema={jobDetailsSchema}
				params={{
					jobStatus: DASHBOARD_JOB_STATUS.EXPIRED,
					jobSection: DASHBOARD_JOB_SECTIONS.JOB_VACANCY_STATS,
					title: t('expired_vacancies_title')
				}}
				opened={modalOpen}
				onClose={() => setModalOpen(false)}
			/>
		</Stack>
	);
};

export default DashboardExpiredVacanciesBreakdown;
