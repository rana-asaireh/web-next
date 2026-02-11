'use client';

import React from 'react';
import {Paper, Stack, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {IBenefitsAndDeductionsTabBenefitCardProps} from '@settings/_lib/models/benefits-and-deductions.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import BenefitsAndDeductionsCardSubTitle from './benefits-and-deductions-card-sub-title';

export const BenefitsAndDeductionsListPercentageCard = ({
	benefit
}: IBenefitsAndDeductionsTabBenefitCardProps): React.ReactElement => {
	const t = useTranslations('benefits_and_deductions');
	const locale = useLocale();
	const {details, sub_benefits} = benefit;
	const hasSubBenefits = sub_benefits && sub_benefits.length > 0;

	return (
		<Paper withBorder radius="md" p="md">
			<Stack gap="xs">
				<Text fz="sm" fw="bold">
					{details.percentage}%
				</Text>

				<BenefitsAndDeductionsCardSubTitle benefit={benefit} />

				{hasSubBenefits && (
					<Stack gap="xs" mt="xs">
						<Text fz="sm" fw="bold" c={LAYOUT_COLORS.HEADING}>
							{t('sub_benefits')}
						</Text>
						<Stack gap="xs">
							{sub_benefits.map((subBenefit) => {
								const subBenefitName = getFieldTranslation({
									field: subBenefit,
									locale,
									translationKey: 'name'
								});

								return (
									<Stack key={subBenefit._id} gap={2}>
										<Text fz="sm">{subBenefit.percentage}%</Text>
										<Text fz="sm" fw="bold" c={LAYOUT_COLORS.HEADING}>
											{subBenefitName}
										</Text>
									</Stack>
								);
							})}
						</Stack>
					</Stack>
				)}
			</Stack>
		</Paper>
	);
};
