'use client';

import {Box, Flex, Stack, Group} from '@mantine/core';
import DashboardPublishedJobsBreakdownWrapper from '@locale/dashboard/_lib/components/dashboard-published-jobs-breakdown-wrapper/dashboard-published-jobs-breakdown-wrapper';
import {useTranslations} from 'next-intl';
import {useDashboardLocale} from '@dashboard/_lib/hooks/use-dashboard-locale';
import DashboardActiveVacanciesBreakdownWrapper from '@locale/dashboard/_lib/components/dashboard-active-vacancies-breakdown-wrapper/dashboard-active-vacancies-breakdown-wrapper';
import DashboardExpiredVacanciesBreakdownWrapper from '@locale/dashboard/_lib/components/dashboard-expired-vacancies-breakdown-wrapper/dashboard-expired-vacancies-breakdown-wrapper';
import DashboardReportButton from '@dashboard/_lib/components/dashboard-report/dashboard-report-button';
import {FormProvider, useForm} from 'react-hook-form';
import {getDashboardDefaultValues} from '@dashboard/_lib/utils/dashboard';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {use, useMemo} from 'react';
import {getAnalyticsFilterFormSchema} from '@dashboard/_lib/utils/dashboard-filter-schema';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {KbDrawerFilterWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-drawer-filter-wrapper';
import DashboardLayout from '@dashboard/_lib/components/dashboard-layout/dashboard-layout';
import {useDashboardLayout} from '@dashboard/_lib/hooks/use-dashboard-layout';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {IconEdit, IconDeviceFloppy, IconRefresh} from '@tabler/icons-react';
import DashboardJobsVsApplications from '@dashboard/_lib/components/dashboard-jobs-vs-applications/dashboard-jobs-vs-applications';
import DashboardJobsByLocations from '@dashboard/_lib/components/dashboard-jobs-by-locations/dashboard-jobs-by-locations';
import DashboardActivities from '@dashboard/_lib/components/dashboard-activities/dashboard-activities';
import DashboardJobSourcingSummary from '@dashboard/_lib/components/dashboard-job-sourcing-summary/dashboard-job-sourcing-summary';
import DashboardOfferDetails from '@dashboard/_lib/components/dashboard-offer-details/dashboard-offer-details';
import DashboardHiringStatus from '@dashboard/_lib/components/dashboard-hiring-status/dashboard-hiring-status';
import DashboardFunnelAnalytics from '@dashboard/_lib/components/dashboard-funnel-analytics/dashboard-funnel-analytics';
import DashboardRecruitmentConversions from '@dashboard/_lib/components/dashboard-recruitment-conversions/dashboard-recruitment-conversions';
import DashboardRecentlyAddedJobs from '@dashboard/_lib/components/dashboard-recently-added-jobs/dashboard-recently-added-jobs';
import DashboardSoonToExpireJobs from '@dashboard/_lib/components/dashboard-soon-to-expire-jobs/dashboard-soon-to-expire-jobs';
import DashboardExpiredJobs from '@dashboard/_lib/components/dashboard-expired-jobs/dashboard-expired-jobs';
import DashboardJobDetails from '@dashboard/_lib/components/dashboard-job-details/dashboard-job-details';
import DashboardApplicantsAnalysisSub from '@dashboard/_lib/components/dashboard-applicants-analysis/dashboard-applicants-analysis-sub';
import DashboardTabs from '@locale/dashboard/_lib/components/dashboard-tabs/dashboard-tabs';
import DashboardJobAnalyticsSkeleton from '@locale/dashboard/_lib/components/dashboard-skeletons/dashboard-job-analytics-skeleton';
import {getDashboardFunnelAnalyticsTemplateSchema} from '@dashboard/_lib/utils/dashboard-funnel-analytics-schema';

const JobAnalyticsPage = (props: {searchParams: Promise<Record<string, string | string[]>>}): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useDashboardLocale();
	const methods = useForm<IDashboardFormData>({
		defaultValues: getDashboardDefaultValues()
	});
	const searchParams = use(props.searchParams);

	const {
		layout,
		isEditMode,
		isLoading,
		isSaving,
		toggleEditMode,
		reorderSections,
		reorderComponents,
		toggleSectionVisibility,
		toggleComponentVisibility,
		reorderStats,
		toggleStatVisibility,
		resetLayout
	} = useDashboardLayout();

	const dashboardFilterSchema = getAnalyticsFilterFormSchema({
		t,
		locale: locale as string
	});

	const funnelTemplateSchema = getDashboardFunnelAnalyticsTemplateSchema({
		placeholder: t('stage_template'),
		locale: locale as string
	});

	const componentMap: Record<string, React.ReactNode> = {
		// Job & vacancy stats
		'published-jobs': <DashboardPublishedJobsBreakdownWrapper />,
		'active-vacancies': <DashboardActiveVacanciesBreakdownWrapper />,
		'expired-vacancies': <DashboardExpiredVacanciesBreakdownWrapper />,

		// Applications stats
		'jobs-vs-applications': <DashboardJobsVsApplications />,

		// Jobs by locations
		'jobs-by-locations': <DashboardJobsByLocations />,
		activities: <DashboardActivities />,

		// Job sourcing
		'job-sourcing-summary': <DashboardJobSourcingSummary />,

		// Applicants analysis - individual cards
		'applicants-analysis-by-country': <DashboardApplicantsAnalysisSub type="country" />,
		'applicants-analysis-by-city': <DashboardApplicantsAnalysisSub type="city" />,
		'applicants-analysis-by-nationality': <DashboardApplicantsAnalysisSub type="nationality" />,
		'applicants-analysis-by-age-groups': <DashboardApplicantsAnalysisSub type="age_group" />,
		'applicants-analysis-by-education': <DashboardApplicantsAnalysisSub type="education" />,
		'applicants-analysis-by-gender': <DashboardApplicantsAnalysisSub type="gender" />,

		// Job details (internal drag-and-drop for individual stats)
		'job-details': (
			<DashboardJobDetails
				isEditMode={isEditMode}
				stats={layout.job_detail_stats}
				reorderStats={reorderStats}
				toggleStatVisibility={toggleStatVisibility}
			/>
		),

		// Offer details
		'offer-details': <DashboardOfferDetails />,

		// Hiring pipeline
		'current-hiring-status': <DashboardHiringStatus type="current" />,
		'last-stage-status': <DashboardHiringStatus type="last" />,

		// Analytics
		'recruitment-funnel': <DashboardFunnelAnalytics type="funnel" />,
		'recruitment-process-length': <DashboardFunnelAnalytics type="process" />,
		'recruitment-metrics': <DashboardFunnelAnalytics type="metrics" />,
		'recruitment-conversions': <DashboardRecruitmentConversions />,

		// Job lists
		'recently-added-jobs': <DashboardRecentlyAddedJobs />,
		'soon-to-expire-jobs': <DashboardSoonToExpireJobs />,
		'expired-job-list': <DashboardExpiredJobs />
	};

	const firstVisibleSection = useMemo(() => layout.sections.find((section) => !section.is_hidden), [layout.sections]);

	return (
		<Stack gap="xl">
			<DashboardTabs
				rightSection={
					<Group gap="sm">
						<KbButton
							schema={{
								label: t('reset_dashboard'),
								variant: 'light',
								leftSection: <IconRefresh size={18} />,
								fullWidth: false,
								disabled: isLoading,
								loading: isSaving
							}}
							onClick={resetLayout}
						/>
						<KbButton
							schema={{
								label: isEditMode ? t('save_layout') : t('edit_dashboard'),
								leftSection: isEditMode ? <IconDeviceFloppy size={18} /> : <IconEdit size={18} />,
								fullWidth: false,
								disabled: isLoading,
								loading: isSaving
							}}
							onClick={toggleEditMode}
						/>
					</Group>
				}
			/>
			{isLoading ? (
				<DashboardJobAnalyticsSkeleton />
			) : (
				<FormProvider {...methods}>
					<DashboardLayout
						componentMap={componentMap}
						layout={layout}
						isEditMode={isEditMode}
						reorderSections={reorderSections}
						reorderComponents={reorderComponents}
						toggleSectionVisibility={toggleSectionVisibility}
						toggleComponentVisibility={toggleComponentVisibility}
						sectionTitleActions={{
							...(firstVisibleSection
								? {
										[firstVisibleSection.key]: (
											<Flex gap="sm" align="center">
												<KbDrawerFilterWrapper
													searchParamsUrl={searchParams}
													filterSchema={dashboardFilterSchema}
													apiLink={API_LINKS.DASHBOARD_ACTIVITIES}
												/>
												<DashboardReportButton />
											</Flex>
										)
									}
								: {}),
							'funnel-analytics-section': (
								<Box w={220}>
									<KbInputsRenderer inputSchema={funnelTemplateSchema} />
								</Box>
							)
						}}
					/>
				</FormProvider>
			)}
		</Stack>
	);
};

export default JobAnalyticsPage;
