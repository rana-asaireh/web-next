'use client';

import {IconFileSpreadsheet} from '@tabler/icons-react';
import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {IAnalyticsModalExportProps} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import {useAnalyticsModalExport} from '@dashboard/_lib/hooks/dashboard-analytics-modal/use-analytics-modal-export';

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
