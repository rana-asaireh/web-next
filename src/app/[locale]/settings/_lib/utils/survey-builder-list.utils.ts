import {FieldArrayWithId} from 'react-hook-form';
import {ITranslations, TranslationDetails} from '@bloovo/web-core/ui';
import {
	ISurvey,
	ISurveyCategory,
	ISurveyCategoryWithCriteria,
	ISurveyCategoryPayload,
	ISurveyPayload
} from '../models/survey-builder-list.interface';
import {CRITERIA_TYPES} from '../constants/survey-builder-list.constant';

// ========== VALIDATION HELPERS ==========

/**
 * Checks if an array contains duplicate values.
 * Filters out empty/undefined values before checking.
 */
export const hasDuplicates = (values: (string | undefined)[]): boolean => {
	const filtered = values.filter(Boolean);

	return filtered.length > 0 && new Set(filtered).size !== filtered.length;
};

/**
 * Checks if a category with the given name already exists.
 * Performs case-insensitive comparison against both main name and translated names.
 */
export const checkCategoryExists = (
	categoryName: string,
	categories: ISurveyCategory[]
): boolean => {
	const normalizedName = categoryName.toLowerCase().trim();

	return categories.some((cat) => {
		if (cat.name.toLowerCase() === normalizedName) return true;

		if (cat.translations) {
			return Object.values(cat.translations).some(
				(translation: TranslationDetails) =>
					translation?.name?.toLowerCase() === normalizedName
			);
		}

		return false;
	});
};

/**
 * Checks if a category already exists by comparing against existing categories.
 * Used for full ISurveyCategory objects with translations.
 */
export const checkCategoryExistsByObject = (
	category: ISurveyCategory,
	categories: ISurveyCategory[]
): boolean => {
	return checkCategoryExists(category.name, categories);
};

/**
 * Builds an ISurveyCategory object from form values.
 * Transforms form data into the proper category structure with ID, name, and translations.
 *
 * @param formValues - The form values containing name and translations
 * @returns ISurveyCategory object ready to be added to the category list
 */
export const buildCategoryFromFormValues = (formValues: {
	name?: string;
	translations: ITranslations;
}): ISurveyCategory => {
	const categoryName = formValues.name?.trim() || '';

	return {
		_id: categoryName.toLowerCase(),
		name: categoryName,
		translations: formValues.translations
	};
};

/**
 * Merges categories from API and surveyData by name.
 * Avoids duplicates by comparing names (case-insensitive).
 * Priority: API categories (master data), Fallback: surveyData categories.
 */
export const mergeCategoriesByName = (
	apiCategories: ISurveyCategory[],
	surveyCategories?: ISurveyCategoryWithCriteria[]
): ISurveyCategory[] => {
	if (!apiCategories) return [];

	const merged = [...apiCategories];
	const existingNames = new Set(
		apiCategories.map((cat) => cat.name.toLowerCase())
	);

	surveyCategories?.forEach((surveyCategory) => {
		if (!existingNames.has(surveyCategory.name.toLowerCase())) {
			merged.push({
				_id: surveyCategory._id,
				name: surveyCategory.name,
				translations: surveyCategory.translations
			});
		}
	});

	return merged;
};

/**
 * Extracts category IDs from surveyData by matching names with merged categories.
 * Returns IDs from merged list to ensure consistency.
 */
export const extractSelectedCategoryIds = (
	surveyCategories: ISurveyCategoryWithCriteria[],
	mergedCategories: ISurveyCategory[]
): string[] => {
	return surveyCategories
		.map((surveyCategory) => {
			const normalizedName = surveyCategory.name.toLowerCase();
			const matched = mergedCategories.find(
				(cat) => cat.name.toLowerCase() === normalizedName
			);

			return matched?._id;
		})
		.filter((id): id is string => id !== undefined);
};

/**
 * Creates default form data structure for a newly selected category.
 * Includes one empty criterion by default.
 */
export const createDefaultCategoryFormData = (
	category: ISurveyCategory
): ISurveyCategoryWithCriteria => ({
	_id: category._id,
	name: category.name,
	translations: category.translations,
	criteria: [
		{
			_id: '',
			display_name: '',
			weight: undefined,
			type: 'weighted_question'
		}
	],
	weight: undefined,
	number_of_free_questions: undefined
});

/**
 * Returns category IDs that are checked but not yet in fieldArray.
 */
export const getIdsToAdd = (
	selectedIds: string[],
	currentFieldIds: string[]
): string[] => selectedIds.filter((id) => !currentFieldIds.includes(id));

/**
 * Returns indices of categories to remove from fieldArray.
 * Returns in reverse order to maintain correct indices during removal.
 */
export const getIndicesToRemove = (
	fields: FieldArrayWithId<ISurvey, 'categories', 'id'>[],
	selectedIds: string[]
): number[] => {
	const indices: number[] = [];
	fields.forEach((field, index) => {
		if (!selectedIds.includes(field._id)) {
			indices.push(index);
		}
	});

	return indices.reverse();
};

// ========== PAYLOAD TRANSFORMATION ==========

/**
 * Counts the number of free questions in a category's criteria.
 * Ported from Angular: criteriaForm.criterias.filter(item => item.type === SURVEY_QUESTION_TYPES.FREE_QUESTION).length
 */
export const countFreeQuestions = (
	criteria: ISurveyCategoryWithCriteria['criteria']
): number => {
	if (!criteria || !Array.isArray(criteria)) return 0;

	return criteria.filter(
		(criterion) => criterion.type === CRITERIA_TYPES.FREE_QUESTION
	).length;
};

/**
 * Transforms a category for the API payload.
 * - Removes _id fields (UI-specific)
 * - Calculates number_of_free_questions
 * - Ensures weight is a number
 * - Cleans up criteria array
 */
const transformCategory = (
	category: ISurveyCategoryWithCriteria
): ISurveyCategoryPayload => {
	const criteria = category.criteria || [];

	return {
		name: category.name,
		translations: category.translations,
		weight: Number(category.weight) || 0,
		criteria: criteria.map((criterion) => ({
			display_name: criterion.display_name,
			weight: Number(criterion.weight) || 0,
			type: criterion.type
		})),
		number_of_free_questions: countFreeQuestions(criteria)
	};
};

/**
 * Transforms the survey form data into the backend API payload format.
 * Ported from Angular: generateSurveyPayload()
 *
 * This function:
 * 1. Removes UI-specific fields (selectedCategories, _id fields)
 * 2. Calculates number_of_free_questions for each category
 * 3. Ensures all numeric fields are proper numbers
 *
 * @param formData - The raw form data from react-hook-form
 * @returns The transformed payload ready for the API
 */
export const transformSurveyPayload = (formData: ISurvey): ISurveyPayload => {
	return {
		name: formData.name,
		categories: (formData.categories || []).map(transformCategory),
		survey_marking_criteria: (formData.survey_marking_criteria || []).map(
			(criteria) => ({
				name: criteria.name,
				value: Number(criteria.value) || 0
			})
		),
		recommendation_options: formData.recommendation_options || []
	};
};
