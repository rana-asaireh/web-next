'use client';

import React from 'react';
import {Paper, SimpleGrid, Stack, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {IBenefitItemSalaryScaleUnit} from '@settings/_lib/models/benefits-and-deductions.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

export const BenefitsAndDeductionsCardLevelsSection = ({
	salaryScaleUnits
}: {
	salaryScaleUnits: IBenefitItemSalaryScaleUnit[];
}): React.ReactElement => {
	const t = useTranslations('benefits_and_deductions');
	const locale = useLocale();

	return (
		<Stack gap="sm">
			<Text fw={500}>{t('levels')}</Text>
			<SimpleGrid cols={{base: 1, md: 2, lg: 3}} spacing="sm">
				{salaryScaleUnits.map((salaryScaleUnit, index) => {
					const levelName = salaryScaleUnit.level?.name || '';
					const unitName = getFieldTranslation({
						field: salaryScaleUnit,
						locale,
						translationKey: 'name'
					});

					return (
						<Paper key={`${salaryScaleUnit._id}-${index}`} withBorder radius="md" p="sm" ps="md">
							<Text fw={700}>{levelName}</Text>
							<Text c={LAYOUT_COLORS.SUB_HEADING}>{unitName}</Text>
						</Paper>
					);
				})}
			</SimpleGrid>
		</Stack>
	);
};
