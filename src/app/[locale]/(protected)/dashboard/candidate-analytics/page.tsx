'use client';

import React from 'react';
import {Group, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useForm, FormProvider} from 'react-hook-form';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import DashboardTabs from '@dashboard/_lib/components/dashboard-tabs/dashboard-tabs';
import DashboardLayout from '@dashboard/_lib/components/dashboard-layout/dashboard-layout';
import {useDashboardCandidateAnalyticsLayout} from '@dashboard/_lib/hooks/use-dashboard-candidate-analytics-layout';
import {getDashboardCandidateAnalyticsComponentMap} from '@dashboard/_lib/utils/dashboard-candidate-analytics-component-map';
import {KbButton} from '@bloovo/web-core/ui';
import {IconDeviceFloppy, IconEdit, IconRefresh} from '@tabler/icons-react';

const CandidateAnalyticsPage = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const methods = useForm<IDashboardFormData>({defaultValues: {}});

	const {
		layout,
		isEditMode,
		isSaving,
		toggleEditMode,
		reorderSections,
		reorderComponents,
		toggleSectionVisibility,
		toggleComponentVisibility,
		resetLayout
	} = useDashboardCandidateAnalyticsLayout();

	const componentMap = getDashboardCandidateAnalyticsComponentMap();

	return (
		<Stack gap="xl">
			<DashboardTabs
				rightSection={
					<Group gap="sm">
						{isEditMode && (
							<KbButton
								schema={{
									label: t('reset_dashboard'),
									variant: 'light',
									leftSection: <IconRefresh size={18} />,
									fullWidth: false,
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
								disabled: isSaving,
								loading: isSaving
							}}
							onClick={toggleEditMode}
						/>
					</Group>
				}
			/>
			<FormProvider {...methods}>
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

export default CandidateAnalyticsPage;
