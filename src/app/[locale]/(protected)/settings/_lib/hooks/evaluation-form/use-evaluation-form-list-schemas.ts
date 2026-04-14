import {useLocale, useTranslations} from 'next-intl';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {
	getCategorySelectionSchema,
	getEvaluationFormNameSchema,
	getEvaluationFormMarkingCriteriaSchema,
	getEvaluationFormRecommendationOptionsSchema,
	getEvaluationFormCategoryCriteriaSchema
} from '@settings/_lib/utils/evaluation-form-list.schema';
import {
	IEvaluationFormCategory,
	IUseEvaluationFormListSchemasReturn
} from '@settings/_lib/models/evaluation-form.interface';

/**
 * Custom hook that manages all form schemas for the Evaluation Form.
 *
 * Centralizes schema creation and memoization to:
 * - Keep the main form hook clean and focused
 * - Ensure schemas are only recalculated when dependencies change
 * - Provide a single source of truth for form structure
 *
 * @param formCategories - Array of available categories for selection
 * @returns Object containing all form schemas
 */
export const useEvaluationFormListSchemas = (
	formCategories: IEvaluationFormCategory[]
): IUseEvaluationFormListSchemasReturn => {
	const locale = useLocale() as LanguagesAbbreviations;
	const t = useTranslations('evaluation_form');
	const basicDetailsSchema = getEvaluationFormNameSchema({t});
	const markingCriteriaSchema = getEvaluationFormMarkingCriteriaSchema({t});
	const recommendationOptionsSchema = getEvaluationFormRecommendationOptionsSchema({t});
	const categoryCriteriaSchema = getEvaluationFormCategoryCriteriaSchema({t});
	const emptyCategoriesSchema = getCategorySelectionSchema({t, categories: [], locale});
	const inputSchemaForValidation = [
		basicDetailsSchema,
		markingCriteriaSchema,
		recommendationOptionsSchema,
		categoryCriteriaSchema,
		emptyCategoriesSchema
	];
	const categorySelectionSchema = getCategorySelectionSchema({
		t,
		categories: formCategories,
		locale
	});

	return {
		inputSchemaForValidation,
		categorySelectionSchema
	};
};
