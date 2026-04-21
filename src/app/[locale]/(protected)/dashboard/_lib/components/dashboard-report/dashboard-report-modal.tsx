'use client';

import {Stack} from '@mantine/core';
import {useTranslations, useLocale} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useForm, FormProvider} from 'react-hook-form';
import {getDashboardFunnelAnalyticsTemplateSchema} from '@dashboard/_lib/utils/dashboard-funnel-analytics-schema';
import {getDashboardReportButtonSchema} from '@dashboard/_lib/utils/dashboard-filter-schema';
import {useDashboardReport} from '@dashboard/_lib/hooks/use-dashboard-report';
import {DASHBOARD_PERMISSIONS} from '@dashboard/_lib/permissions/dashboard.permissions';

const DashboardReportModal = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const tc = useTranslations('core');
	const locale = useLocale();
	const [opened, {open, close}] = useDisclosure(false);
	const {exportData, loading} = useDashboardReport({t, onSuccess: close});
	const methods = useForm<{stageTemplate: string}>({
		defaultValues: {stageTemplate: ''}
	});
	const templateSchema = getDashboardFunnelAnalyticsTemplateSchema({
		placeholder: tc('select'),
		locale
	});
	templateSchema.name = 'stageTemplate';
	templateSchema.label = t('stage_template');

	const handleSubmit = methods.handleSubmit((data) => {
		exportData({stageTemplate: data.stageTemplate});
	});

	return (
		<>
			<KbProtected {...DASHBOARD_PERMISSIONS.canExportDashboardReport()}>
				<KbButton
					schema={{
						...getDashboardReportButtonSchema({t}),
						loading
					}}
					onClick={open}
				/>
			</KbProtected>
			<KbModal
				opened={opened}
				setOpened={close}
				onCloseModal={close}
				onSubmitClick={handleSubmit}
				modalSchema={{
					title: t('stage_template'),
					closeIcon: true,
					closeLabel: tc('close')
				}}
			>
				<FormProvider {...methods}>
					<Stack>
						<KbInputsRenderer inputSchema={templateSchema} />
					</Stack>
				</FormProvider>
			</KbModal>
		</>
	);
};

export default DashboardReportModal;
