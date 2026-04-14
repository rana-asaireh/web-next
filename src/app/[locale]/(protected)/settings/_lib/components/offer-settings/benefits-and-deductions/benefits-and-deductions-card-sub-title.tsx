import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {Text} from '@mantine/core';
import {IBenefitsAndDeductionsTabBenefitCardProps} from '@settings/_lib/models/benefits-and-deductions.interface';
import {useLocale} from 'next-intl';
import React, {ReactNode} from 'react';

const BenefitsAndDeductionsCardSubTitle = ({benefit}: IBenefitsAndDeductionsTabBenefitCardProps): ReactNode => {
	const locale = useLocale();
	const benefitName = getFieldTranslation({
		field: benefit,
		locale
	});

	return (
		<Text fz="sm" c={LAYOUT_COLORS.HEADING} tt="capitalize">
			{benefitName}
		</Text>
	);
};

export default BenefitsAndDeductionsCardSubTitle;
