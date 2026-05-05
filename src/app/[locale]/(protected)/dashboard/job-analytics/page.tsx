'use client';

import {Flex, Stack, Group} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import DashboardReportModal from '@dashboard/_lib/components/dashboard-report/dashboard-report-modal';
import {FormProvider, useForm} from 'react-hook-form';
import {getDashboardDefaultValues} from '@dashboard/_lib/utils/dashboard';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {use} from 'react';
import {getAnalyticsFilterFormSchema} from '@dashboard/_lib/utils/dashboard-filter-schema';
import {KbDrawerFilterWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-drawer-filter-wrapper';
import DashboardLayout from '@dashboard/_lib/components/dashboard-layout/dashboard-layout';
import {useDashboardLayout} from '@dashboard/_lib/hooks/use-dashboard-layout';
import {KbButton} from '@bloovo/web-core/ui';
import {IconEdit, IconDeviceFloppy, IconRefresh} from '@tabler/icons-react';
import DashboardFunnelSectionTitle from '@dashboard/_lib/components/dashboard-funnel-analytics/dashboard-funnel-section-title';
import DashboardTabs from '@dashboard/_lib/components/dashboard-tabs/dashboard-tabs';
import DashboardJobAnalyticsSkeleton from '@dashboard/_lib/components/dashboard-skeletons/dashboard-job-analytics-skeleton';
import {getDashboardComponentMap} from '@dashboard/_lib/utils/dashboard-component-map';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {DASHBOARD_PERMISSIONS} from '@dashboard/_lib/permissions/dashboard.permissions';

const JobAnalyticsPage = (props: {searchParams: Promise<Record<string, string | string[]>>}): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale().toUpperCase();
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

	const componentMap = getDashboardComponentMap({isEditMode, layout, reorderStats, toggleStatVisibility});
	const firstVisibleSection = layout.sections.find((section) => !section.is_hidden);
	const isFunnelSectionFirst = firstVisibleSection?.key === 'funnel-analytics-section';
	const dashboardFilterSchema = getAnalyticsFilterFormSchema({t, locale: locale as string});

	const filterExportButtons = (
		<Flex gap="sm" align="center">
			<KbProtected requiredPermissions={DASHBOARD_PERMISSIONS.canFilterDashboard().requiredPermissions}>
				<KbDrawerFilterWrapper
					searchParamsUrl={searchParams}
					filterSchema={dashboardFilterSchema}
					apiLink=""
					updateOnSubmit={true}
				/>
			</KbProtected>
			<DashboardReportModal />
		</Flex>
	);

	const sectionTitleActions = {
		...(firstVisibleSection && !isFunnelSectionFirst ? {[firstVisibleSection.key]: filterExportButtons} : {}),
		'funnel-analytics-section': isFunnelSectionFirst ? (
			<Flex gap="sm" align="center" wrap="wrap">
				<DashboardFunnelSectionTitle />
				{filterExportButtons}
			</Flex>
		) : (
			<DashboardFunnelSectionTitle />
		)
	};

	return (
		<Stack gap="xl">
			<DashboardTabs
				//TODO:: to be added directly inside
				rightSection={
					<Group gap="sm">
						{isEditMode && (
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
						)}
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
						sectionTitleActions={sectionTitleActions}
					/>
				</FormProvider>
			)}
		</Stack>
	);
};

export default JobAnalyticsPage;
