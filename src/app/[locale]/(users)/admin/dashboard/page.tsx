'use client';

import {Flex, Grid, GridCol, Stack, Text, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import DashboardPrimarySectionCardWrapper from '@dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import DashboardVacanciesAnalyticsWrapper from '@dashboard/_lib/components/dashboard-vacancies-analytics-wrapper/dashboard-vacancies-analytics-wrapper';
import {FormProvider, useForm} from 'react-hook-form';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {getDashboardDefaultValues} from '@dashboard/_lib/utils/dashboard';
import DashboardPublishedAndExpiredJobsBreakdownWrapper from '@dashboard/_lib/components/dashboard-published-and-expired-jobs-breakdown-wrapper/dashboard-published-and-expired-jobs-breakdown-wrapper';
import DashboardPublishedJobsBreakdownWrapper from '@dashboard/_lib/components/dashboard-published-jobs-breakdown-wrapper/dashboard-published-jobs-breakdown-wrapper';
import DashboardReportButton from '@dashboard/_lib/components/dashboard-report/dashboard-report-button';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {use, useEffect} from 'react';
import {getAdminDashboardFilterFormSchema} from '@dashboard/_lib/utils/dashboard-filter-schema';
import {KbDrawerFilterWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-drawer-filter-wrapper';
import useUserLookupType from '@core-adapter/_lib/hooks/use-lookup-type';
import {useConfirmEmail} from '@auth/_lib/hooks/use-confirm-email';

const AdminDashboard = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const t = useTranslations('dashboard');
	const searchParams = use(props.searchParams);
	const confirmationToken = searchParams?.token;
	const {confirmEmailWithToken} = useConfirmEmail();

	useEffect(() => {
		if (confirmationToken) {
			confirmEmailWithToken({
				t,
				token: confirmationToken as string,
				withSuccessToast: {
					title: 'successfully_confirmed',
					message: 'email_has_been_successfully_confirmed'
				}
			});
		}
	}, []);
	const methods = useForm<IDashboardFormData>({
		defaultValues: getDashboardDefaultValues()
	});
	const {lookupType} = useUserLookupType();
	const adminDashboardFilterSchema = getAdminDashboardFilterFormSchema({
		t,
		lookupType
	});

	return (
		<Stack>
			<FormProvider {...methods}>
				<Flex justify="space-between" align="center">
					<Title order={3}>{t('dashboard')}</Title>
					<Flex gap="sm" align="center">
						<KbDrawerFilterWrapper
							searchParamsUrl={searchParams}
							filterSchema={adminDashboardFilterSchema}
							apiLink={API_LINKS.JOBS_BREAKDOWN}
						/>
						<DashboardReportButton />
					</Flex>
				</Flex>
				<DashboardPrimarySectionCardWrapper>
					<Text ta="center" fw="bold">
						{t('job_and_vacancy_stats')}
					</Text>
				</DashboardPrimarySectionCardWrapper>
				<Grid>
					<GridCol span={{md: 6, lg: 4}}>
						<DashboardPublishedJobsBreakdownWrapper />
					</GridCol>
					<GridCol span={{md: 6, lg: 4}}>
						<DashboardPublishedAndExpiredJobsBreakdownWrapper />
					</GridCol>
					<GridCol span={{md: 6, lg: 4}}>
						<DashboardVacanciesAnalyticsWrapper />
					</GridCol>
				</Grid>
			</FormProvider>
		</Stack>
	);
};

export default AdminDashboard;
