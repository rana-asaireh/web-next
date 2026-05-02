'use client';

import React from 'react';
import {Flex, Group, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useForm, FormProvider} from 'react-hook-form';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import DashboardTabs from '@dashboard/_lib/components/dashboard-tabs/dashboard-tabs';
import DashboardRequisitionHeaderFilter from '@dashboard/_lib/components/dashboard-job-requisitions/dashboard-requisition-header-filter';
import DashboardLayout from '@dashboard/_lib/components/dashboard-layout/dashboard-layout';
import {useDashboardJobRequisitionsLayout} from '@dashboard/_lib/hooks/use-dashboard-job-requisitions-layout';
import {getDashboardJobRequisitionsComponentMap} from '@dashboard/_lib/utils/dashboard-job-requisitions-component-map';
import {KbButton} from '@bloovo/web-core/ui';
import {IconDeviceFloppy, IconEdit, IconRefresh} from '@tabler/icons-react';

const JobRequisitionsPage = (): React.ReactNode => {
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
	} = useDashboardJobRequisitionsLayout();

	const componentMap = getDashboardJobRequisitionsComponentMap();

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
					sectionSubHeaders={{
						'job-requisition-time-calc': (
							<Flex mb="sm" w="100%">
								<DashboardRequisitionHeaderFilter />
							</Flex>
						)
					}}
				/>
			</FormProvider>
		</Stack>
	);
};

export default JobRequisitionsPage;
