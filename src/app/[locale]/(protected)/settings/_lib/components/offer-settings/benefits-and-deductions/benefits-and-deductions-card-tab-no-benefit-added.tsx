import {Center, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {ReactNode} from 'react';

const BenefitsAndDeductionsCardTabNoBenefitAdded = ({benefitType}: {benefitType: string}): ReactNode => {
	const t = useTranslations('benefits_and_deductions');

	return (
		<Center py="md">
			<Text c="black" mt="md">
				{t(`no_${benefitType}_added`)}
			</Text>
		</Center>
	);
};

export default BenefitsAndDeductionsCardTabNoBenefitAdded;
