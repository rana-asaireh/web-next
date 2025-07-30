'use client';

import {Flex, Grid, GridCol, Stack, Text, Title} from '@mantine/core';
import DashboardPublishedJobsBreakdownWrapper from '@locale/dashboard/_lib/components/dashboard-published-jobs-breakdown-wrapper/dashboard-published-jobs-breakdown-wrapper';
import DashboardVacanciesAnalyticsWrapper from '@locale/dashboard/_lib/components/dashboard-vacancies-analytics-wrapper/dashboard-vacancies-analytics-wrapper';
import {useTranslations} from 'next-intl';
import DashboardPublishedAndExpiredJobsBreakdownWrapper from '@locale/dashboard/_lib/components/dashboard-published-and-expired-jobs-breakdown-wrapper/dashboard-published-and-expired-jobs-breakdown-wrapper';
import DashboardReportButton from '@dashboard/_lib/components/dashboard-report/dashboard-report-button';
import DashboardPrimarySectionCardWrapper from '@locale/dashboard/_lib/components/dashboard-primary-section-card-wrapper/dashboard-primary-section-card-wrapper';
import DashboardJobsVsApplications from '@dashboard/_lib/components/dashboard-jobs-vs-applications/dashboard-jobs-vs-applications';
import DashboardJobsByLocations from '@dashboard/_lib/components/dashboard-jobs-by-locations/dashboard-jobs-by-locations';
import DashboardActivities from '@dashboard/_lib/components/dashboard-activities/dashboard-activities';
import {FormProvider, useForm} from 'react-hook-form';
import {getDashboardDefaultValues} from '@dashboard/_lib/utils/dashboard';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {use, useEffect} from 'react';
import {useRouter} from 'next/navigation';
import {useConfirmEmail} from '@auth/_lib/hooks/use-confirm-email';
import {getDashboardFilterFormSchema} from '@dashboard/_lib/utils/dashboard-filter-schema';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {KbDrawerFilterWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-drawer-filter-wrapper';
import useUserLookupType from '@core-adapter/_lib/hooks/use-lookup-type';

const Dashboard = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const t = useTranslations('dashboard');
	const methods = useForm<IDashboardFormData>({
		defaultValues: getDashboardDefaultValues()
	});
	const searchParams = use(props.searchParams);
	const confirmationToken = searchParams?.token;
	const isFirstTime = searchParams?.isFirstTime;
	const {confirmEmailWithToken} = useConfirmEmail();
	const router = useRouter();

	useEffect(() => {
		if (confirmationToken) {
			confirmEmailWithToken({
				t,
				token: confirmationToken as string,
				withSuccessToast: {
					title: 'successfully_confirmed',
					message: 'email_has_been_successfully_confirmed'
				}
			}).then(() => {
				if (!isFirstTime) router.replace(window.location.pathname);
			});
		}
	}, []);

	const {lookupType} = useUserLookupType();
	const dashboardFilterSchema = getDashboardFilterFormSchema({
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
							filterSchema={dashboardFilterSchema}
							apiLink={API_LINKS.DASHBOARD_ACTIVITIES}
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
				<DashboardPrimarySectionCardWrapper>
					<Text ta="center" fw="bold">
						{t('applications_stats')}
					</Text>
				</DashboardPrimarySectionCardWrapper>
				<DashboardJobsVsApplications />

				<DashboardPrimarySectionCardWrapper>
					<Text ta="center" fw="bold">
						{t('jobs_by_countries_cities')}
					</Text>
				</DashboardPrimarySectionCardWrapper>
				<Grid>
					<GridCol span={{md: 6}}>
						<DashboardJobsByLocations />
					</GridCol>
					<GridCol span={{md: 6}}>
						<DashboardActivities />
					</GridCol>
				</Grid>
			</FormProvider>
		</Stack>
	);
};

export default Dashboard;
