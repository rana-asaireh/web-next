import {useCallback} from 'react';
import {useFieldArray, useFormContext} from 'react-hook-form';
import {IUseSurveyBuilderListCategoryCriteriasSectionReturn} from '@settings/_lib/models/survey-builder-list.interface';

export const useSurveyBuilderListCategoryCriteriasSection = (
	categoryKey: string
): IUseSurveyBuilderListCategoryCriteriasSectionReturn => {
	const {control} = useFormContext();

	const {
		fields: criteriaFields,
		append: appendCriteria,
		remove: removeCriteria
	} = useFieldArray({
		control,
		name: `${categoryKey}.criteria`
	});

	const handleAddCriteria = useCallback(() => {
		appendCriteria({
			display_name: '',
			weight: '',
			type: 'weighted_question'
		});
	}, [appendCriteria]);

	const handleRemoveCriteria = useCallback(
		(criteriaIndex: number) => {
			removeCriteria(criteriaIndex);
		},
		[removeCriteria]
	);

	return {
		criteriaFields,
		handleAddCriteria,
		handleRemoveCriteria
	};
};
