'use client';

import React from 'react';
import {Paper, Stack, Text} from '@mantine/core';
import {useLocale} from 'next-intl';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {IBenefitsAndDeductionsTabBenefitCardProps} from '@settings/_lib/models/benefits-and-deductions.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

export const BenefitsAndDeductionsListFreeTextCard = ({
	benefit
}: IBenefitsAndDeductionsTabBenefitCardProps): React.ReactElement => {
	const locale = useLocale();
	const benefitName = getFieldTranslation({
		field: benefit,
		locale,
		translationKey: 'name'
	});

	return (
		<Paper withBorder radius="md" p="md">
			<Stack gap="xs">
				<Text fz="sm" c={LAYOUT_COLORS.HEADING} tt="capitalize">
					{benefitName}
				</Text>
			</Stack>
		</Paper>
	);
};
