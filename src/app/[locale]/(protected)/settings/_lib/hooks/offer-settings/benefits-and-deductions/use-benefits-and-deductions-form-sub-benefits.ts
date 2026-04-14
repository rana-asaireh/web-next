import {useFieldArray} from 'react-hook-form';

export const useBenefitsAndDeductionsFormSubBenefits = ({
	benefitIndex
}: {
	benefitIndex: number;
}): {
	fields: Record<'id', string>[];
	hasSubBenefits: boolean;
	handleAddSubBenefit: () => void;
	handleRemoveSubBenefit: (index: number) => void;
} => {
	const {fields, append, remove} = useFieldArray({
		name: `benefits.percentage.${benefitIndex}.sub_benefits`
	});

	const handleAddSubBenefit = () => {
		append({
			translations: {
				AR: {name: ''},
				EN: {name: ''}
			},
			percentage: ''
		});
	};

	const handleRemoveSubBenefit = (index: number) => {
		remove(index);
	};

	return {
		fields,
		hasSubBenefits: fields.length > 0,
		handleAddSubBenefit,
		handleRemoveSubBenefit
	};
};
