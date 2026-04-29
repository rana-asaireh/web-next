'use client';

import {Stack, ScrollArea, Box} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useDashboardAnalyticsModal} from '@dashboard/_lib/hooks/dashboard-analytics-modal/use-dashboard-analytics-modal';
import {IDashboardAnalyticsModalProps} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import AnalyticsModalToolbar from './analytics-modal-toolbar';
import AnalyticsModalTable from './analytics-modal-table';
import AnalyticsModalPagination from './analytics-modal-pagination';

const DashboardAnalyticsModal = ({schema, params, opened, onClose}: IDashboardAnalyticsModalProps): React.ReactNode => {
	const {
		title,
		tableHead,
		tableRows,
		isLoading,
		totalPages,
		resolvedFilters,
		exportUrl,
		sortOrder,
		filterValues,
		page,
		canGoNext,
		canGoPrev,
		handleSearch,
		handleSortChange,
		handleFilterChange,
		handleReset,
		handleNextPage,
		handlePrevPage
	} = useDashboardAnalyticsModal({schema, params, opened});

	return (
		<KbModal
			modalSchema={{
				title: title,
				size: 'xxl',
				closeIcon: true,
				withoutFooter: true
			}}
			opened={opened}
			setOpened={onClose}
		>
			<Box pos="sticky" top={0} bg="white" pb="md" style={{zIndex: 10}}>
				<AnalyticsModalToolbar
					schema={schema}
					params={params}
					sortOrder={sortOrder}
					filterValues={filterValues}
					resolvedFilters={resolvedFilters}
					exportUrl={exportUrl}
					onSearch={handleSearch}
					onSortChange={handleSortChange}
					onFilterChange={handleFilterChange}
					onReset={handleReset}
				/>
			</Box>

			<Stack>
				<ScrollArea styles={{content: {minWidth: '100%'}}} type="auto" offsetScrollbars>
					<AnalyticsModalTable isLoading={isLoading} tableHead={tableHead} tableRows={tableRows} />
				</ScrollArea>

				<AnalyticsModalPagination
					page={page}
					totalPages={totalPages}
					isLoading={isLoading}
					canGoNext={canGoNext}
					canGoPrev={canGoPrev}
					onNext={handleNextPage}
					onPrev={handlePrevPage}
				/>
			</Stack>
		</KbModal>
	);
};

export default DashboardAnalyticsModal;
