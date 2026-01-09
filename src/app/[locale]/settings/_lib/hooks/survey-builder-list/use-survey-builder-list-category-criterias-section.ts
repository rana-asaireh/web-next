import {useFieldArray, useFormContext} from 'react-hook-form';
import {IUseSurveyBuilderListCategoryCriteriaSectionReturn} from '@settings/_lib/models/survey-builder.interface';

export const useSurveyBuilderListCategoryCriteriasSection = (
	categoryKey: string
): IUseSurveyBuilderListCategoryCriteriaSectionReturn => {
	const {control} = useFormContext();

	const {
		fields: criteriaFields,
		append: appendCriteria,
		remove: removeCriteria
	} = useFieldArray({
		control,
		name: `${categoryKey}.criteria`
	});

	const handleAddCriteria = () => {
		appendCriteria({
			display_name: '',
			weight: '',
			type: 'weighted_question'
		});
	};

	const handleRemoveCriteria = (criteriaIndex: number) => {
		removeCriteria(criteriaIndex);
	};

	return {
		criteriaFields,
		handleAddCriteria,
		handleRemoveCriteria
	};
};
