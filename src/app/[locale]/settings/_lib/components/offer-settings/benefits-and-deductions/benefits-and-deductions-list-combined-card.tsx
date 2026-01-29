'use client';

import React from 'react';
import {Box, Paper, Text, useDirection} from '@mantine/core';
import {useLocale} from 'next-intl';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {IBenefitsAndDeductionsTabBenefitCardProps} from '@settings/_lib/models/benefits-and-deductions.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

export const BenefitsAndDeductionsListCombinedCard = ({
	benefit
}: IBenefitsAndDeductionsTabBenefitCardProps): React.ReactElement => {
	const locale = useLocale();
	const {dir} = useDirection();
	const {details} = benefit;
	const benefitName = getFieldTranslation({
		field: benefit,
		locale,
		translationKey: 'name'
	});

	return (
		<Paper withBorder radius="md" p="md">
			<Box>
				<Text dir="ltr" ta={dir === 'ltr' ? 'start' : 'end'} fz="sm" fw="bold">
					{details.formula}
				</Text>
				<Text fz="sm" c={LAYOUT_COLORS.HEADING} tt="capitalize">
					{benefitName}
				</Text>
			</Box>
		</Paper>
	);
};
