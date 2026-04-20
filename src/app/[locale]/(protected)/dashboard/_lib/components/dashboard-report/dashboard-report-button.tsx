'use client';

import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {getDashboardReportButtonSchema} from '@dashboard/_lib/utils/dashboard-filter-schema';
import {useDashboardReport} from '@dashboard/_lib/hooks/use-dashboard-report';
import {KbButton} from '@bloovo/web-core/ui';
import DashboardReportModal from './dashboard-report-modal';

const DashboardReportButton = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const [opened, {open, close}] = useDisclosure(false);
	const {exportData, loading} = useDashboardReport({t, onSuccess: close});

	return (
		<>
			<KbButton
				schema={{
					...getDashboardReportButtonSchema({
						t
					}),
					loading
				}}
				onClick={open}
			/>
			<DashboardReportModal
				opened={opened}
				onClose={close}
				onConfirm={(data) => exportData({stageTemplate: data.stageTemplate})}
			/>
		</>
	);
};

export default DashboardReportButton;
