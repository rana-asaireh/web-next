import {useFieldArray, useFormContext} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {InputSchema} from '@bloovo/web-core/ui';
import {getSurveyBuilderCategoryCriteriaSchema} from '@settings/_lib/utils/survey-builder-list.schema';
import {IUseSurveyBuilderListCategoryCardReturn} from '@settings/_lib/models/survey-builder-list.interface';

export const useSurveyBuilderListCategoryCard = (
	categoryIndex: number
): IUseSurveyBuilderListCategoryCardReturn => {
	const {control} = useFormContext();
	const t = useTranslations('survey_builder_list');

	const totalWeightSchema = {
		...getSurveyBuilderCategoryCriteriaSchema({t}).children?.[0]
	} as InputSchema;

	const categoryKey = `categories.${categoryIndex}`;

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
		totalWeightSchema,
		categoryKey,
		handleAddCriteria,
		handleRemoveCriteria
	};
};
