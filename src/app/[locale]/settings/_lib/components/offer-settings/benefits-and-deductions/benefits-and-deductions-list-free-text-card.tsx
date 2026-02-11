'use client';

import React from 'react';
import {Paper, Stack} from '@mantine/core';
import {IBenefitsAndDeductionsTabBenefitCardProps} from '@settings/_lib/models/benefits-and-deductions.interface';
import BenefitsAndDeductionsCardSubTitle from './benefits-and-deductions-card-sub-title';

export const BenefitsAndDeductionsListFreeTextCard = ({
	benefit
}: IBenefitsAndDeductionsTabBenefitCardProps): React.ReactElement => {
	return (
		<Paper withBorder radius="md" p="md">
			<Stack gap="xs">
				<BenefitsAndDeductionsCardSubTitle benefit={benefit} />
			</Stack>
		</Paper>
	);
};
