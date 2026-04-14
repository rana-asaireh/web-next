import {useLocale, useTranslations} from 'next-intl';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {
	getCategorySelectionSchema,
	getSurveyBuilderNameSchema,
	getSurveyBuilderMarkingCriteriaSchema,
	getSurveyBuilderRecommendationOptionsSchema,
	getSurveyBuilderCategoryCriteriaSchema
} from '@settings/_lib/utils/survey-builder-list.schema';
import {ISurveyCategory, IUseSurveyBuilderListSchemasReturn} from '@settings/_lib/models/survey-builder.interface';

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
export const useSurveyBuilderListSchemas = (formCategories: ISurveyCategory[]): IUseSurveyBuilderListSchemasReturn => {
	const locale = useLocale() as LanguagesAbbreviations;
	const t = useTranslations('survey_builder');

	// Basic details schema (survey name)
	const basicDetailsSchema = getSurveyBuilderNameSchema({t});

	// Marking criteria schema (name + value pairs)
	const markingCriteriaSchema = getSurveyBuilderMarkingCriteriaSchema({t});

	// Recommendation options schema
	const recommendationOptionsSchema = getSurveyBuilderRecommendationOptionsSchema({t});

	// Category criteria schema (weight + criteria details)
	const categoryCriteriaSchema = getSurveyBuilderCategoryCriteriaSchema({t});

	// Empty categories schema for initial form setup
	const emptyCategoriesSchema = getCategorySelectionSchema({t, categories: [], locale});

	// Combined schema array for useZodForm
	const inputSchemaForValidation = [
		basicDetailsSchema,
		markingCriteriaSchema,
		recommendationOptionsSchema,
		categoryCriteriaSchema,
		emptyCategoriesSchema
	];

	// Dynamic category selection schema (updates when categories change)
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
