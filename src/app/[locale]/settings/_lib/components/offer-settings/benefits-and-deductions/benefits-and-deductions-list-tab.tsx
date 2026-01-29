'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import {IBenefitsAndDeductionsListTabProps} from '@settings/_lib/models/benefits-and-deductions.interface';
import BenefitsAndDeductionsCardTabNoBenefitAdded from './benefits-and-deductions-card-tab-no-benefit-added';

export const BenefitsAndDeductionsListTab = ({
	benefits,
	benefitType,
	renderCard
}: IBenefitsAndDeductionsListTabProps): React.ReactElement => {
	return !benefits || benefits.length === 0 ? (
		<BenefitsAndDeductionsCardTabNoBenefitAdded benefitType={benefitType} />
	) : (
		<SimpleGrid cols={{base: 1, md: 2}} spacing="md" mt="md">
			{benefits.map((benefit) => (
				<React.Fragment key={benefit._id}>{renderCard(benefit)}</React.Fragment>
			))}
		</SimpleGrid>
	);
};
