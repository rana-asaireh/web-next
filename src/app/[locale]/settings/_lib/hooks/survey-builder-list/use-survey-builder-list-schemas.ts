import {useMemo} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {
	getCategorySelectionSchema,
	getSurveyBuilderBasicDetailsSchema,
	getSurveyBuilderMarkingCriteriaSchema,
	getSurveyBuilderRecommendationOptionsSchema,
	getSurveyBuilderCategoryCriteriaSchema
} from '@settings/_lib/utils/survey-builder-list.schema';
import {
	ISurveyCategory,
	IUseSurveyBuilderListSchemasReturn
} from '@settings/_lib/models/survey-builder-list.interface';

/**
 * Custom hook that manages all form schemas for the Survey Builder.
 *
 * Centralizes schema creation and memoization to:
 * - Keep the main form hook clean and focused
 * - Ensure schemas are only recalculated when dependencies change
 * - Provide a single source of truth for form structure
 *
 * @param formCategories - Array of available categories for selection
 * @returns Object containing all form schemas
 */
export const useSurveyBuilderListSchemas = (
	formCategories: ISurveyCategory[]
): IUseSurveyBuilderListSchemasReturn => {
	const locale = useLocale() as LanguagesAbbreviations;
	const t = useTranslations('survey_builder_list');

	// Basic details schema (survey name)
	const basicDetailsSchema = useMemo(
		() => getSurveyBuilderBasicDetailsSchema({t}),
		[t]
	);

	// Marking criteria schema (name + value pairs)
	const markingCriteriaSchema = useMemo(
		() => getSurveyBuilderMarkingCriteriaSchema({t}),
		[t]
	);

	// Recommendation options schema
	const recommendationOptionsSchema = useMemo(
		() => getSurveyBuilderRecommendationOptionsSchema({t}),
		[t]
	);

	// Category criteria schema (weight + criteria details)
	const categoryCriteriaSchema = useMemo(
		() => getSurveyBuilderCategoryCriteriaSchema({t}),
		[t]
	);

	// Empty categories schema for initial form setup
	const emptyCategoriesSchema = useMemo(
		() => getCategorySelectionSchema({t, categories: [], locale}),
		[t, locale]
	);

	// Combined schema array for useZodForm
	const inputSchemaForValidation = useMemo(
		() => [
			basicDetailsSchema,
			markingCriteriaSchema,
			recommendationOptionsSchema,
			categoryCriteriaSchema,
			emptyCategoriesSchema
		],
		[
			basicDetailsSchema,
			markingCriteriaSchema,
			recommendationOptionsSchema,
			categoryCriteriaSchema,
			emptyCategoriesSchema
		]
	);

	// Dynamic category selection schema (updates when categories change)
	const categorySelectionSchema = useMemo(
		() =>
			getCategorySelectionSchema({
				t,
				categories: formCategories,
				locale
			}),
		[formCategories, locale, t]
	);

	return {
		inputSchemaForValidation,
		categorySelectionSchema
	};
};
