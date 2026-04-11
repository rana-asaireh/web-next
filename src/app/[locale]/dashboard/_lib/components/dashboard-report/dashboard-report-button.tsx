'use client';

import {useTranslations} from 'next-intl';
import {getDashboardReportButtonSchema} from '@dashboard/_lib/utils/dashboard-filter-schema';
import {useDashboardReport} from './hooks/use-dashboard-report';
import {KbButton} from '@bloovo/web-core/ui';

const DashboardReportButton = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {exportData, loading} = useDashboardReport({t});

	return (
		<KbButton
			schema={{
				...getDashboardReportButtonSchema({
					t
				}),
				loading
			}}
			onClick={exportData}
		/>
	);
};

export default DashboardReportButton;
