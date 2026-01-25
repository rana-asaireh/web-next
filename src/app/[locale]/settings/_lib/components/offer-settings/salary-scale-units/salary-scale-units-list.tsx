'use client';

import React from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {SimpleGrid} from '@mantine/core';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useSalaryScaleUnitsActions} from '@settings/_lib/hooks/offer-settings/use-salary-scale-units-actions';
import {ISalaryScaleUnit} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {SalaryScaleUnitsSubHeader} from '@settings/_lib/components/offer-settings/salary-scale-units/salary-scale-units-sub-header';
import SalaryScaleUnitsListSkeleton from './salary-scale-units-list-skeleton';
import {useSalaryScaleUnits} from '@settings/_lib/hooks/offer-settings/use-salary-scale-units';
import {SalaryScaleUnitsHeaderActions} from '@settings/_lib/components/offer-settings/salary-scale-units/salary-scale-units-header-actions';
import {SalaryScaleUnitSubmitModal} from '@settings/_lib/components/offer-settings/salary-scale-units/salary-scale-unit-submit-modal';

/**
 * SalaryScaleUnitsList component renders the complete salary scale units management interface.
 * Includes level stepper, units list with CRUD operations, and modal for create/edit.
 *
 * @returns {React.ReactElement} The rendered list component.
 */
export const SalaryScaleUnitsList = (): React.ReactElement => {
	const t = useTranslations('salary_scale_structure');
	const locale = useLocale();
	const {
		unitsRequiredPermissions,
		handleEditStructure,
		handleOpenCreateModal,
		handleOpenEditModal,
		isModalOpened,
		handleCloseModal,
		units,
		selectedLevelId,
		selectedLevelIndex,
		stepperSteps,
		handleLevelSelect,
		selectedLevel,
		selectedUnit,
		revalidateUnitsData
	} = useSalaryScaleUnits();

	const {salaryScaleLevels, isSubmitting, error, onSubmit, isLoadingLevels, revalidateDataURL} =
		useSalaryScaleUnitsActions({selectedUnit, selectedLevel, revalidateUnitsData});

	const {docs: unitsList, totalDocs, page, totalPages: pages} = units || {};

	return (
		<>
			{isLoadingLevels ? (
				<SalaryScaleUnitsListSkeleton />
			) : (
				<KbPrimaryListLayout
					page={page}
					pages={pages}
					totalDocs={totalDocs}
					headerSecondaryChildren={<SalaryScaleUnitsHeaderActions />}
					searchResetConfig={{
						keepQueryParams: ['status', 'searchName'],
						keysToRevalidate: revalidateDataURL
					}}
					searchCustomConfigs={{customSearchKey: 'searchName'}}
					error={error}
					subHeaderChildren={
						salaryScaleLevels?.length > 0 && (
							<SalaryScaleUnitsSubHeader
								selectedLevelIndex={selectedLevelIndex}
								handleEditStructure={handleEditStructure}
								handleLevelSelect={handleLevelSelect}
								handleOpenCreateModal={handleOpenCreateModal}
								selectedLevelId={selectedLevelId}
								stepperSteps={stepperSteps}
							/>
						)
					}
				>
					<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
						{unitsList?.map((unit: ISalaryScaleUnit) => (
							<KbListSecondaryCard
								t={t}
								title={getFieldTranslation({
									locale: locale,
									field: unit
								})}
								subTitle={`${t('created_on')} ${formatDate({dateString: unit?.created_by?.at || '', locale})}`}
								item={{
									...unit,
									canDeleted: !unit?.deleted,
									canRestore: unit?.deleted,
									canEdit: !unit?.deleted
								}}
								key={unit._id}
								onClickDeleteButton={() =>
									onSubmit({item: unit, actionType: unit.deleted ? 'restore' : 'delete'})
								}
								actionsModalSchema={{
									type: 'danger',
									closeIcon: true
								}}
								onClickEditButton={() => handleOpenEditModal({item: unit})}
								requiredPermissions={unitsRequiredPermissions}
							/>
						))}
					</SimpleGrid>
				</KbPrimaryListLayout>
			)}
			<SalaryScaleUnitSubmitModal
				opened={isModalOpened}
				onClose={handleCloseModal}
				selectedUnit={selectedUnit}
				onSubmit={(formValue) => onSubmit({formValue, actionType: selectedUnit ? 'update' : 'create'})}
				isSubmitting={isSubmitting}
				error={error}
				salaryScaleLevels={salaryScaleLevels}
			/>
		</>
	);
};
