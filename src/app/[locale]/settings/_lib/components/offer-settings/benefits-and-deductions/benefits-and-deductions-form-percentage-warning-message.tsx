import {isNullable} from '@bloovo/web-core/utils';
import {Text} from '@mantine/core';
import {IBenefitFormItem, IBenefitFormSubBenefit} from '@settings/_lib/models/benefits-and-deductions.interface';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {useWatch} from 'react-hook-form';

const BenefitsAndDeductionsFormPercentageWarningMessage = ({
	hasBenefits,
	benefitPercentageItemIndex
}: {
	hasBenefits: boolean;
	benefitPercentageItemIndex?: number;
}): ReactNode => {
	const t = useTranslations('benefits_and_deductions');
	const isSubBenefit = !isNullable({value: benefitPercentageItemIndex});
	const inputToWatch = isSubBenefit
		? `benefits.percentage.${benefitPercentageItemIndex}.sub_benefits`
		: 'benefits.percentage';
	const warningMessage = isSubBenefit ? t('total_sub_percentage_warning') : t('total_main_percentage_warning');
	const totalPercentage = useWatch<Record<string, IBenefitFormItem[] | IBenefitFormSubBenefit[]>>({
		name: inputToWatch,
		compute: (data) => {
			return (data ?? []).reduce((total, percentageData) => {
				const percentage = isSubBenefit
					? (percentageData as IBenefitFormSubBenefit)?.percentage
					: (percentageData as IBenefitFormItem).details?.percentage;

				return total + Number(percentage || 0);
			}, 0);
		}
	}) as number;

	// Determine if the warning should be shown
	// For sub-benefits, show warning if totalPercentage > 100
	// For main benefits, show warning if totalPercentage !== 100
	const showPercentageWarning = hasBenefits && (isSubBenefit ? totalPercentage > 100 : totalPercentage !== 100);

	return showPercentageWarning ? (
		<Text c="warning" fw={500}>
			{warningMessage}
		</Text>
	) : null;
};

export default BenefitsAndDeductionsFormPercentageWarningMessage;
