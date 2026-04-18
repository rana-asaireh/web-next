'use client';

import {Stack, ScrollArea} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useDashboardAnalyticsModal} from '../../hooks/dashboard-analytics-modal/use-dashboard-analytics-modal';
import AnalyticsModalToolbar from './sub-components/analytics-modal-toolbar';
import AnalyticsModalTable from './sub-components/analytics-modal-table';
import AnalyticsModalPagination from './sub-components/analytics-modal-pagination';
import {IDashboardAnalyticsModalProps} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';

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
				size: 'xl',
				closeIcon: true,
				withoutFooter: true
			}}
			opened={opened}
			setOpened={onClose}
		>
			<ScrollArea styles={{content: {minWidth: '100%'}}}>
				<Stack>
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

					<AnalyticsModalTable isLoading={isLoading} tableHead={tableHead} tableRows={tableRows} />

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
			</ScrollArea>
		</KbModal>
	);
};

export default DashboardAnalyticsModal;
