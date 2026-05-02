import {Stack, Skeleton} from '@mantine/core';
import {KbNoResult} from '@bloovo/web-core/ui';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';
import {useTranslations} from 'next-intl';
import {IAnalyticsModalTableProps} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import {ANALYTICS_MODAL_TABLE_LOADING_ROWS} from '@dashboard/_lib/constants/dashboard-jobs-analytics.constants';

const AnalyticsModalTable = ({isLoading, tableHead, tableRows}: IAnalyticsModalTableProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const hasData = !!tableRows?.length;

	if (isLoading) {
		return (
			<Stack gap="xs">
				{Array.from({length: ANALYTICS_MODAL_TABLE_LOADING_ROWS}, (_, rowIndex) => (
					<Skeleton key={rowIndex} h={36} radius="sm" />
				))}
			</Stack>
		);
	}

	if (!hasData) {
		return <KbNoResult label={t('no_results_found')} />;
	}

	return <KbTable tableHead={tableHead} tableRows={tableRows} horizontalSpacing="xl" />;
};

export default AnalyticsModalTable;
