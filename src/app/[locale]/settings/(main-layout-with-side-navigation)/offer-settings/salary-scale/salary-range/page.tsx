'use client';

import React from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {SalaryRangeActionHeader} from '@settings/_lib/components/salary-range/salary-range-action-header';
import {KbTableLoading} from '@bloovo/web-core/ui';
import {getCreateSalaryRangeSchema} from '@settings/_lib/utils/offer-settings/salary-range/salary-range';
import {OFFER_API_LINKS} from '@settings/_lib/constants/api';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';
import {SalaryRangeDeleteModal} from '@settings/_lib/components/salary-range/salary-range-delete-modal';
import {SubmitSalaryRangeModal} from '@settings/_lib/components/salary-range/submit-salary-range-modal';
import {SalaryPositionModal} from '@settings/_lib/components/salary-range/salary-position-modal';
import {useSalaryRanges} from '@settings/_lib/hooks/offer-settings/salary-range/use-salary-ranges';

const SalaryRangePage = (): React.ReactElement => {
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
		isSubmitModalOpened,
		onClosePositionModal,
		isPositionModalOpened,
		setSelectedSalaryRange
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
					apiLink: OFFER_API_LINKS.GET_SALARY_RANGES_LIST
				}}
				searchResetConfig={{
					keepQueryParams: ['term', 'range'],
					keysToRevalidate: [OFFER_API_LINKS.GET_SALARY_RANGES_LIST]
				}}
				updateOnSubmit={false}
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
				isSubmitModalOpened={isSubmitModalOpened}
			/>
			<SalaryPositionModal
				isPositionModalOpened={isPositionModalOpened}
				onClosePositionModal={() => {
					onClosePositionModal();
					setSelectedSalaryRange(undefined);
				}}
				selectedSalaryRange={selectedSalaryRange}
			/>
		</>
	);
};
export default SalaryRangePage;
