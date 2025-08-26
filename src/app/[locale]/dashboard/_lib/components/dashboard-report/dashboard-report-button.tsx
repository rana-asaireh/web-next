'use client';

import {useTranslations} from 'next-intl';
import {getDashboardReportButtonSchema} from '@dashboard/_lib/utils/dashboard-filter-schema';
import {useDashboardReport} from './hooks/use-dashboard-report';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbButton} from '@bloovo/web-core/ui';

const DashboardReportButton = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {exportData, loading} = useDashboardReport({t});

	return (
		<KbProtectedButton
			requiredPermissions={[
				USER_PERMISSIONS.DASHBOARD_VIEW,
				USER_PERMISSIONS.DASHBOARD_VIEW_EXPORT_TO_EXCEL
			]}
			allowedUserTypes={[USER_TYPE.ADMIN]}
		>
			<KbButton
				schema={{
					...getDashboardReportButtonSchema({
						t
					}),
					loading
				}}
				onClick={exportData}
			/>
		</KbProtectedButton>
	);
};

export default DashboardReportButton;
