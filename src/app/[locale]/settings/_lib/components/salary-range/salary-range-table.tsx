'use client';

import React from 'react';
import {KbTableLoading} from '@bloovo/web-core/ui';
import {useSalaryRanges} from '@settings/_lib/hooks/salary-range/use-salary-ranges';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';
import {SalaryRangeActionHeader} from '@settings/_lib/components/salary-range/salary-range-action-header';
import {SalaryRangeDeleteModal} from '@settings/_lib/components/salary-range/salary-range-delete-modal';
import {SubmitSalaryRangeModal} from '@settings/_lib/components/salary-range/submit-salary-range-modal';
import {SalaryPositionModal} from '@settings/_lib/components/salary-range/salary-position-modal';

export const SalaryRangeTable = (): React.ReactElement => {
	const {
		salaryRangesData,
		salaryRangeTableHead,
		tableBody,
		isLoading,
		selectedSalaryRange,
		openAddModal,
		onCloseDeleteModal,
		isDeleteModalOpened,
		onCloseCreateModal,
		isCreateModalOpened,
		onClosePositionModal,
		isPositionModalOpened
	} = useSalaryRanges();

	return (
		<>
			<KbPrimaryListLayout
				headerSecondaryChildren={<SalaryRangeActionHeader onClickAddButton={openAddModal} />}
				isLoading={isLoading}
				page={salaryRangesData?.page}
				pages={salaryRangesData?.pages}
				totalDocs={salaryRangesData?.totalDocs}
				contentLoading={<KbTableLoading />}
			>
				<KbTable tableHead={salaryRangeTableHead} tableRows={tableBody} isLoading={isLoading} layout="auto" />
			</KbPrimaryListLayout>
			<SalaryRangeDeleteModal
				selectedSalaryRange={selectedSalaryRange}
				isDeleteModalOpened={isDeleteModalOpened}
				onCloseDeleteModal={onCloseDeleteModal}
			/>
			{/* Add/Edit Salary Range Modal */}
			<SubmitSalaryRangeModal
				selectedSalaryRange={selectedSalaryRange}
				onCloseCreateModal={onCloseCreateModal}
				isCreateModalOpened={isCreateModalOpened}
			/>
			{/*/!* Salary Position Modal *!/*/}
			<SalaryPositionModal
				isPositionModalOpened={isPositionModalOpened}
				onClosePositionModal={onClosePositionModal}
				selectedSalaryRange={selectedSalaryRange}
			/>
		</>
	);
};
