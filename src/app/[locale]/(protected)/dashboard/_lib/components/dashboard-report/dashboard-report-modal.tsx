'use client';

import {Stack} from '@mantine/core';
import {useTranslations, useLocale} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useForm, FormProvider} from 'react-hook-form';
import {getDashboardFunnelAnalyticsTemplateSchema} from '@dashboard/_lib/utils/dashboard-funnel-analytics-schema';
import {IDashboardReportModalProps} from '@dashboard/_lib/models/dashboard.interface';

const DashboardReportModal = ({opened, onClose, onConfirm}: IDashboardReportModalProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const tc = useTranslations('core');
	const locale = useLocale();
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
		onConfirm({stageTemplate: data.stageTemplate});
	});

	return (
		<KbModal
			opened={opened}
			setOpened={onClose}
			onCloseModal={onClose}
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
	);
};

export default DashboardReportModal;
