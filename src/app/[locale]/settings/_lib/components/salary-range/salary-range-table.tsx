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
import {SALARY_RANGE_API} from '@settings/_lib/constants/api';
import {getCreateSalaryRangeSchema} from '@settings/_lib/utils/offer-settings/salary-range/salary-range';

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
		onCloseSubmitModal,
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
				filterSchemaProps={{
					filterSchema: [getCreateSalaryRangeSchema()],
					apiLink: SALARY_RANGE_API.GET_SALARY_RANGES_LIST
				}}
				updateOnSubmit={false}
				showResetButton={true}
				searchResetConfig={{keepQueryParams: ['term', 'range']}}
			>
				<KbTable tableHead={salaryRangeTableHead} tableRows={tableBody} isLoading={isLoading} layout="auto" />
			</KbPrimaryListLayout>
			<SalaryRangeDeleteModal
				selectedSalaryRange={selectedSalaryRange}
				isDeleteModalOpened={isDeleteModalOpened}
				onCloseDeleteModal={onCloseDeleteModal}
			/>
			<SubmitSalaryRangeModal
				selectedSalaryRange={selectedSalaryRange}
				onCloseSubmitModal={onCloseSubmitModal}
				isCreateModalOpened={isCreateModalOpened}
			/>
			<SalaryPositionModal
				isPositionModalOpened={isPositionModalOpened}
				onClosePositionModal={onClosePositionModal}
				selectedSalaryRange={selectedSalaryRange}
			/>
		</>
	);
};
