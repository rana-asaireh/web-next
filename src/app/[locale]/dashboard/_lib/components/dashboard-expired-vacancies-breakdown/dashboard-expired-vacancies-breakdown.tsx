'use client';

import React from 'react';
import {Card, Stack, Text, Title, Skeleton} from '@mantine/core';
import DashboardIconInfoCard from '@locale/dashboard/_lib/components/dashboard-icon-info-card/dashboard-icon-info-card';
import {IconCircleCheckFilled, IconUserPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@locale/dashboard/_lib/constants/api';
import {IDashboardJobBreakdown} from '@locale/dashboard/_lib/models/dashboard-jobs-breakdown.interface';
import {useSearchParams} from 'next/navigation';
import {formatNumber} from '@bloovo/web-core/utils';

const DashboardExpiredVacanciesBreakdown = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const searchParams = useSearchParams();
	const queryString = new URLSearchParams(Array.from(searchParams?.entries()))?.toString();
	const {data, isLoading} = useKbFetch<IDashboardJobBreakdown>({
		url: `${API_LINKS.JOBS_BREAKDOWN}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	const expiredVacancies = data?.job_analysis?.expired_vacancies_breakdown;

	return (
		<Stack gap="md" h="100%">
			<Card bg="primary.1" p="md" bdrs="lg">
				<Stack gap={0}>
					<Title order={2} fw="normal" c="red.4">
						{isLoading ? (
							<Skeleton h={32} w="100%" mb="sm" />
						) : (
							formatNumber({
								value: expiredVacancies?.number_of_vacancies
							})
						)}
					</Title>
					<Text size="sm" fw="bold" c="dark.9">
						{t('no_of_expired_vacancies_label')}
					</Text>
				</Stack>
			</Card>
			<Stack>
				<DashboardIconInfoCard
					title={t('vacancies_hired_for')}
					value={expiredVacancies?.closed_vacancies?.toString()}
					Icon={IconCircleCheckFilled}
					colorIcon="green.6"
					bgIcon="green.1"
					isLoading={isLoading}
				/>
				<DashboardIconInfoCard
					title={t('vacancies_still_vacant')}
					value={expiredVacancies?.open_vacancies?.toString()}
					Icon={IconUserPlus}
					colorIcon="blue.6"
					bgIcon="blue.1"
					isLoading={isLoading}
				/>
			</Stack>
		</Stack>
	);
};

export default DashboardExpiredVacanciesBreakdown;
