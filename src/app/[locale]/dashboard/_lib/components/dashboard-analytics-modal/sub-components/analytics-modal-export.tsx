'use client';

import {IconFileSpreadsheet} from '@tabler/icons-react';
import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {useAnalyticsModalExport} from '../hooks/use-analytics-modal-export';
import {IAnalyticsModalExportProps} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';

const AnalyticsModalExport = ({exportUrl}: IAnalyticsModalExportProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {isExporting, handleExport} = useAnalyticsModalExport({exportUrl});

	if (!exportUrl) return null;

	return (
		<KbButton
			schema={{
				label: t('export_to_excel'),
				fullWidth: false,
				size: 'lg',
				loading: isExporting,
				leftSection: <IconFileSpreadsheet size={18} />
			}}
			onClick={handleExport}
		/>
	);
};

export default AnalyticsModalExport;
