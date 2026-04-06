'use client';

import {Flex, Stack} from '@mantine/core';
import DashboardPublishedJobsBreakdownWrapper from '@locale/dashboard/_lib/components/dashboard-published-jobs-breakdown-wrapper/dashboard-published-jobs-breakdown-wrapper';
import {useTranslations} from 'next-intl';
import DashboardActiveVacanciesBreakdownWrapper from '@locale/dashboard/_lib/components/dashboard-active-vacancies-breakdown-wrapper/dashboard-active-vacancies-breakdown-wrapper';
import DashboardExpiredVacanciesBreakdownWrapper from '@locale/dashboard/_lib/components/dashboard-expired-vacancies-breakdown-wrapper/dashboard-expired-vacancies-breakdown-wrapper';
import DashboardReportButton from '@dashboard/_lib/components/dashboard-report/dashboard-report-button';
import DashboardJobsVsApplications from '@dashboard/_lib/components/dashboard-jobs-vs-applications/dashboard-jobs-vs-applications';
import DashboardJobsByLocations from '@dashboard/_lib/components/dashboard-jobs-by-locations/dashboard-jobs-by-locations';
import DashboardActivities from '@dashboard/_lib/components/dashboard-activities/dashboard-activities';
import {FormProvider, useForm} from 'react-hook-form';
import {getDashboardDefaultValues} from '@dashboard/_lib/utils/dashboard';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {use} from 'react';
import {getDashboardFilterFormSchema} from '@dashboard/_lib/utils/dashboard-filter-schema';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {KbDrawerFilterWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-drawer-filter-wrapper';
import useUserLookupType from '@core-adapter/_lib/hooks/use-lookup-type';
import DashboardLayout from '@dashboard/_lib/components/dashboard-layout/dashboard-layout';
import {useDashboardLayout} from '@dashboard/_lib/hooks/use-dashboard-layout';
import {KbButton} from '@bloovo/web-core/ui';
import {IconEdit, IconDeviceFloppy} from '@tabler/icons-react';

const JobAnalyticsPage = (props: {searchParams: Promise<Record<string, string | string[]>>}): React.ReactNode => {
	const t = useTranslations('dashboard');
	const methods = useForm<IDashboardFormData>({
		defaultValues: getDashboardDefaultValues()
	});
	const searchParams = use(props.searchParams);

	const {
		layout,
		isEditMode,
		toggleEditMode,
		reorderSections,
		reorderComponents,
		toggleSectionVisibility,
		toggleComponentVisibility
	} = useDashboardLayout();

	const {lookupType} = useUserLookupType();
	const dashboardFilterSchema = getDashboardFilterFormSchema({
		t,
		lookupType
	});

	const componentMap = {
		'published-jobs': <DashboardPublishedJobsBreakdownWrapper />,
		'active-vacancies': <DashboardActiveVacanciesBreakdownWrapper />,
		'expired-vacancies': <DashboardExpiredVacanciesBreakdownWrapper />,
		'jobs-vs-applications': <DashboardJobsVsApplications />,
		'jobs-by-locations': <DashboardJobsByLocations />,
		activities: <DashboardActivities />
	};

	return (
		<Stack>
			<FormProvider {...methods}>
				<Flex gap="sm" align="center" justify={{base: 'flex-start', md: 'flex-end'}}>
					<KbDrawerFilterWrapper
						searchParamsUrl={searchParams}
						filterSchema={dashboardFilterSchema}
						apiLink={API_LINKS.DASHBOARD_ACTIVITIES}
					/>
					<DashboardReportButton />
					<KbButton
						schema={{
							label: isEditMode ? t('save_layout') : t('edit_dashboard'),
							variant: 'outline',
							leftSection: isEditMode ? <IconDeviceFloppy size={18} /> : <IconEdit size={18} />,
							fullWidth: false,
							size: 'lg'
						}}
						onClick={toggleEditMode}
					/>
				</Flex>

				<DashboardLayout
					componentMap={componentMap}
					layout={layout}
					isEditMode={isEditMode}
					reorderSections={reorderSections}
					reorderComponents={reorderComponents}
					toggleSectionVisibility={toggleSectionVisibility}
					toggleComponentVisibility={toggleComponentVisibility}
				/>
			</FormProvider>
		</Stack>
	);
};

export default JobAnalyticsPage;
