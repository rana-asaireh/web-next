'use client';

import React from 'react';
import {Box, Paper, Text, useDirection} from '@mantine/core';
import {IBenefitsAndDeductionsTabBenefitCardProps} from '@settings/_lib/models/benefits-and-deductions.interface';
import BenefitsAndDeductionsCardSubTitle from './benefits-and-deductions-card-sub-title';

export const BenefitsAndDeductionsListCombinedCard = ({
	benefit
}: IBenefitsAndDeductionsTabBenefitCardProps): React.ReactElement => {
	const {dir} = useDirection();
	const {details} = benefit;

	return (
		<Paper withBorder radius="md" p="md">
			<Box>
				<Text dir="ltr" ta={dir === 'ltr' ? 'start' : 'end'} fz="sm" fw="bold">
					{details.formula}
				</Text>
				<BenefitsAndDeductionsCardSubTitle benefit={benefit} />
			</Box>
		</Paper>
	);
};
