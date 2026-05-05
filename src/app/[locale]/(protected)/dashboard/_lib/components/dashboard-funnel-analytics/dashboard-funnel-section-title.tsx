'use client';

import {Box, Group} from '@mantine/core';
import {useTranslations, useLocale} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getDashboardFunnelAnalyticsTemplateSchema} from '@dashboard/_lib/utils/dashboard-funnel-analytics-schema';
import {useDashboardFunnelAnalytics} from '@dashboard/_lib/hooks/use-dashboard-funnel-analytics';
import AnalyticsModalExport from '@dashboard/_lib/components/dashboard-analytics-modal/analytics-modal-export';

const DashboardFunnelSectionTitle = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale();
	const templateSchema = getDashboardFunnelAnalyticsTemplateSchema({placeholder: t('select'), locale});
	const {exportUrl} = useDashboardFunnelAnalytics();

	return (
		<Group align="center" gap="sm">
			<AnalyticsModalExport exportUrl={exportUrl} />
			<Box w={200}>
				<KbInputsRenderer inputSchema={templateSchema} />
			</Box>
		</Group>
	);
};

export default DashboardFunnelSectionTitle;
