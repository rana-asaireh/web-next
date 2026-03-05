'use client';

import React from 'react';
import {Stack} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useBenefitsAndDeductionsList} from '@settings/_lib/hooks/offer-settings/benefits-and-deductions/use-benefits-and-deductions-list';
import {BENEFITS_AND_DEDUCTIONS_API_LINKS} from '@settings/_lib/constants/api';
import {IBenefitItem} from '@settings/_lib/models/benefits-and-deductions.interface';
import {BenefitsAndDeductionsHeader} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-header';
import {BenefitsAndDeductionsListSkeleton} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-list-skeleton';
import {BenefitsAndDeductionsCard} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-card';

const BenefitsAndDeductionsListPage = (): React.ReactElement => {
	const {benefitsListData, isLoadingBenefitsList, benefitsListError} = useBenefitsAndDeductionsList();
	const {docs: benefitItems = [], totalDocs, page, totalPages} = benefitsListData || {};

	return (
		<KbPrimaryListLayout
			isLoading={isLoadingBenefitsList}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			error={benefitsListError}
			headerSecondaryChildren={<BenefitsAndDeductionsHeader />}
			numberOfRightActions={2}
			searchResetConfig={{keysToRevalidate: [BENEFITS_AND_DEDUCTIONS_API_LINKS.GET_ALL]}}
			contentLoading={<BenefitsAndDeductionsListSkeleton />}
		>
			<Stack gap="md">
				{benefitItems.map((benefitItem: IBenefitItem) => (
					<BenefitsAndDeductionsCard key={benefitItem._id} benefitItem={benefitItem} />
				))}
			</Stack>
		</KbPrimaryListLayout>
	);
};

export default BenefitsAndDeductionsListPage;
