'use client';

import React from 'react';
import {Paper, Stack, Text} from '@mantine/core';
import {useLocale} from 'next-intl';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {IBenefitsAndDeductionsTabBenefitCardProps} from '@settings/_lib/models/benefits-and-deductions.interface';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import BenefitsAndDeductionsCardSubTitle from './benefits-and-deductions-card-sub-title';

export const BenefitsAndDeductionsListAmountCard = ({
	benefit
}: IBenefitsAndDeductionsTabBenefitCardProps): React.ReactElement => {
	const locale = useLocale();
	const {settings} = useWebsiteSettings();
	const {default_currency} = settings || {};
	const {details} = benefit;
	const defaultCurrency =
		locale == 'ar'
			? getFieldTranslation({
					field: default_currency,
					locale
				})
			: default_currency?.abbreviation;

	return (
		<Paper withBorder radius="md" p="md">
			<Stack gap={0}>
				<Text fz="sm" fw="bold">
					{defaultCurrency} {details.amount}
				</Text>
				<BenefitsAndDeductionsCardSubTitle benefit={benefit} />
			</Stack>
		</Paper>
	);
};
