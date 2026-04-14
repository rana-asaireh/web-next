import {useFieldArray} from 'react-hook-form';
import {BenefitCategory, IUseBenefitsFieldArrayReturn} from '@settings/_lib/models/benefits-and-deductions.interface';
import {BENEFIT_DEFAULTS} from '@settings/_lib/constants/benefits-and-deductions.constant';

/**
 * Custom hook to manage a field array for a specific benefit category within the offer settings benefits form.
 * It abstracts the logic for interacting with `react-hook-form`'s `useFieldArray` for benefits.
 *
 * @param {BenefitCategory} category - The category of benefits to manage (e.g., 'amount', 'percentage', 'combined', 'free_text').
 * @returns {IUseBenefitsFieldArrayReturn} An object containing:
 * - `fields`: The list of benefit items in the field array.
 * - `hasBenefits`: A boolean indicating if there are any benefits in this category.
 * - `handleAddBenefit`: A function to append a new default benefit item to the category.
 * - `handleRemoveBenefit`: A function to remove a benefit item by its index.
 *
 * @example
 * const { fields, handleAddBenefit } = useBenefitsFieldArray('amount');
 */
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
