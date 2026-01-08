'use client';

import React from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {SimpleGrid} from '@mantine/core';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useSalaryScaleUnits} from '@settings/_lib/hooks/offer-settings/use-salary-scale-units';
import {ISalaryScaleUnit} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import SalaryScaleUnitsHeaderActions from './salary-scale-units-header-actions';
import SalaryScaleUnitSubmitModal from './salary-scale-unit-submit-modal';
import {SubHeaderChildren} from '@settings/_lib/components/offer-settings/salary-scale-units/sub-header-children';
import SalaryScaleUnitsListSkeleton from './salary-scale-units-list-skeleton';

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
		salaryScaleLevels,
		units,
		selectedLevelId,
		selectedLevelIndex,
		isSubmitting,
		error,
		stepperSteps,
		handleLevelSelect,
		onSubmit,
		unitsRequiredPermissions,
		handleEditStructure,
		handleOpenCreateModal,
		handleOpenEditModal,
		isModalOpened,
		handleCloseModal,
		selectedUnit,
		isLoadingLevels,
		revalidateDataURL
	} = useSalaryScaleUnits();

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
						keepQueryParams: ['status', 'name'],
						keysToRevalidate: revalidateDataURL
					}}
					searchCustomConfigs={{customSearchKey: 'name'}}
					error={error}
					subHeaderChildren={
						salaryScaleLevels?.length > 0 && (
							<SubHeaderChildren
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
								subTitle={`${t('created_on')} ${formatDate({dateString: unit.created_at, locale})}`}
								item={{
									...unit,
									type: 'salary-scale-unit',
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
								titleSchema={{fw: 500}}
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

export default SalaryScaleUnitsList;
