import {useWatch} from 'react-hook-form';
import {useLocale} from 'next-intl';
import {IBenefitsFormCategorized, IBenefitVariable} from '@settings/_lib/models/benefits-and-deductions.interface';
import {collectBenefitVariablesForDisplay} from '@settings/_lib/utils/benefits-and-deductions';

export const useBenefitsAndDeductionsFormCombinedTable = (): IBenefitVariable[] => {
	const locale = useLocale().toUpperCase();
	const benefits = useWatch<{benefits: IBenefitsFormCategorized}>({name: 'benefits'}) as IBenefitsFormCategorized;

	return collectBenefitVariablesForDisplay(benefits, locale);
};
