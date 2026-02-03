import {useFieldArray} from 'react-hook-form';
import {BenefitCategory, IUseBenefitsFieldArrayReturn} from '@settings/_lib/models/benefits-and-deductions.interface';
import {BENEFIT_DEFAULTS} from '@settings/_lib/constants/benefits-and-deductions.constant';

export const useBenefitsFieldArray = (category: BenefitCategory): IUseBenefitsFieldArrayReturn => {
	const {fields, append, remove} = useFieldArray({
		name: `benefits.${category}`
	});

	const handleAddBenefit = () => {
		append(BENEFIT_DEFAULTS[category]);
	};

	return {
		fields,
		hasBenefits: fields.length > 0,
		handleAddBenefit,
		handleRemoveBenefit: remove
	};
};
