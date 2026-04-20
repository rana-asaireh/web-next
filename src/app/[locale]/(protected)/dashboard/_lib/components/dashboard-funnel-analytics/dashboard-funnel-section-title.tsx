'use client';

import {Box} from '@mantine/core';
import {useTranslations, useLocale} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getDashboardFunnelAnalyticsTemplateSchema} from '@dashboard/_lib/utils/dashboard-funnel-analytics-schema';

const DashboardFunnelSectionTitle = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale();
	const templateSchema = getDashboardFunnelAnalyticsTemplateSchema({placeholder: t('stage_template'), locale});

	return (
		<Box w={200}>
			<KbInputsRenderer inputSchema={templateSchema} />
		</Box>
	);
};

export default DashboardFunnelSectionTitle;
