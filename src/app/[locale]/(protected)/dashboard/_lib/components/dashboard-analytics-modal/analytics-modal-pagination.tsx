import {Flex} from '@mantine/core';
import {IAnalyticsModalPaginationProps} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';

const AnalyticsModalPagination = ({
	page,
	totalPages,
	onPageChange
}: IAnalyticsModalPaginationProps): React.ReactNode => {
	if (totalPages <= 1) return null;

	return (
		<Flex justify="flex-end">
			<KbPagination page={page} pages={totalPages} onPageChange={onPageChange} withUpdateUrl={false} />
		</Flex>
	);
};

export default AnalyticsModalPagination;
