'use client';

import React from 'react';
import {Group, Paper, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbCurrencyDisplay} from '@core-adapter/_lib/components/kb-currency-display/kb-currency-display';
import {IBenefitsAndDeductionsTabBenefitCardProps} from '@settings/_lib/models/benefits-and-deductions.interface';
import BenefitsAndDeductionsCardSubTitle from './benefits-and-deductions-card-sub-title';

export const BenefitsAndDeductionsListAmountCard = ({
	benefit
}: IBenefitsAndDeductionsTabBenefitCardProps): React.ReactElement => {
	const t = useTranslations();
	const {details} = benefit;

	return (
		<Paper withBorder radius="md" p="md">
			<Stack gap={0}>
				<Group gap={4}>
					<KbCurrencyDisplay
						t={t}
						wrapCurrencyWithParentheses={false}
						labelSchema={{label: '', fz: 'sm', fw: 'bold'}}
					/>
					<Text fz="sm" fw="bold">
						{details.amount}
					</Text>
				</Group>
				<BenefitsAndDeductionsCardSubTitle benefit={benefit} />
			</Stack>
		</Paper>
	);
};
