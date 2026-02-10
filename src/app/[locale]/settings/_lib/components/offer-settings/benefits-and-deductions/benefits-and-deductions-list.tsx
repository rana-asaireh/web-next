'use client';

import React from 'react';
import {Stack} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useBenefitsAndDeductionsList} from '@settings/_lib/hooks/offer-settings/benefits-and-deductions/use-benefits-and-deductions-list';
import {useBenefitsAndDeductionsActions} from '@settings/_lib/hooks/offer-settings/benefits-and-deductions/use-benefits-and-deductions-actions';
import {BENEFITS_AND_DEDUCTIONS_API_LINKS} from '@settings/_lib/constants/api';
import {IBenefitItem} from '@settings/_lib/models/benefits-and-deductions.interface';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {BenefitsAndDeductionsCard} from './benefits-and-deductions-card';
import {BenefitsAndDeductionsHeader} from './benefits-and-deductions-header';
import {BenefitsAndDeductionsListSkeleton} from './benefits-and-deductions-list-skeleton';

/**
 * Main list component for Benefits and Deductions feature
 * Uses KbPrimaryListLayout for consistent list page structure
 */
export const BenefitsAndDeductionsList = (): React.ReactElement => {
	const {benefitsListData, isLoadingBenefitsList, benefitsListError} = useBenefitsAndDeductionsList();
	const {handleNavigateToCreate, handleNavigateToEdit, onSubmit} = useBenefitsAndDeductionsActions();

	const handleDeleteOrRestore = async ({item, actionType}: {item: IKbListCardItem; actionType: string}) => {
		await onSubmit({
			payload: item,
			actionType: actionType as ActionType
		});
	};

	const {docs: benefitItems = [], totalDocs, page, totalPages} = benefitsListData || {};

	return (
		<KbPrimaryListLayout
			isLoading={isLoadingBenefitsList}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			error={benefitsListError}
			headerSecondaryChildren={<BenefitsAndDeductionsHeader onClickCreateButton={handleNavigateToCreate} />}
			numberOfRightActions={2}
			searchResetConfig={{keysToRevalidate: [BENEFITS_AND_DEDUCTIONS_API_LINKS.GET_ALL]}}
			searchCustomConfigs={{customSearchKey: 'term'}}
			contentLoading={<BenefitsAndDeductionsListSkeleton />}
		>
			<Stack gap="md">
				{benefitItems.map((benefitItem: IBenefitItem) => (
					<BenefitsAndDeductionsCard
						key={benefitItem._id}
						benefitItem={benefitItem}
						onClickEditButton={handleNavigateToEdit}
						onClickDeleteButton={handleDeleteOrRestore}
					/>
				))}
			</Stack>
		</KbPrimaryListLayout>
	);
};
