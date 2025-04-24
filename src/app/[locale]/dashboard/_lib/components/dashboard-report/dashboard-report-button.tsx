'use client';

import {useTranslations} from 'next-intl';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {getDashboardReportButtonSchema} from '@dashboard/_lib/utils/dashboard-filter-schema';
import {useDashboardReport} from './hooks/use-dashboard-report';

const DashboardReportButton = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {exportData, loading} = useDashboardReport({t});

	return (
		<JbButton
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
