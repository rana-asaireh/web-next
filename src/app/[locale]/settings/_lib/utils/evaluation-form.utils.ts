import {
	IEvaluationForm,
	IEvaluationFormCategory,
	IEvaluationFormCategoryWithCriteria,
	IEvaluationFormCategoryPayload,
	IEvaluationFormPayload
} from '@settings/_lib/models/evaluation-form.interface';
import {CRITERIA_TYPES} from '@settings/_lib/constants/evaluation-form.constant';

/**
 * Normalizes a category or criteria name for comparison.
 * Converts to lowercase and trims whitespace.
 */
export const normalizeCategoryName = (name: string): string => name.toLowerCase().trim();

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
 * Performs case-insensitive comparison against both main name;
 */
export const checkCategoryExists = (categoryName: string, categories: IEvaluationFormCategory[]): boolean => {
	const normalizedName = normalizeCategoryName(categoryName);

	return categories.some((cat) => {
		if (normalizeCategoryName(cat.name) === normalizedName) return true;

		return false;
	});
};

/**
 * Merges categories from API and evaluationFormData by name.
 * Avoids duplicates by comparing names (case-insensitive).
 *
 * Priority: API categories (master data) are used first.
 * Custom categories from evaluationFormData that don't exist in API are appended.
 *
 * Important: For categories that exist in both API and evaluationFormData,
 * the API ID is used (from apiCategories array). This ensures
 * consistency when syncing selectedCategories with the form.
 */
export const mergeCategoriesByName = (
	apiCategories: IEvaluationFormCategory[],
	evaluationFormCategories?: IEvaluationFormCategoryWithCriteria[]
): IEvaluationFormCategory[] => {
	if (!apiCategories) return [];

	const existingNames = new Set(apiCategories.map((cat) => normalizeCategoryName(cat.name)));

	const customCategories = (evaluationFormCategories ?? [])
		.filter((cat) => !existingNames.has(normalizeCategoryName(cat.name)))
		.map((cat) => ({
			_id: cat._id,
			name: cat.name,
			translations: cat.translations
		}));

	return [...apiCategories, ...customCategories];
};

/**
 * Extracts category IDs from evaluationFormData by matching names with merged categories.
 * Returns IDs from merged list to ensure consistency.
 */
export const extractSelectedCategoryIds = (
	evaluationFormCategories: IEvaluationFormCategoryWithCriteria[] = [],
	mergedCategories: IEvaluationFormCategory[] = []
): string[] => {
	return evaluationFormCategories
		.map((evaluationFormCategory) => {
			const normalizedName = normalizeCategoryName(evaluationFormCategory.name);
			const matched = mergedCategories.find((cat) => normalizeCategoryName(cat.name) === normalizedName);

			return matched?._id;
		})
		.filter((id): id is string => id !== undefined);
};

/**
 * Counts the number of free questions in a category's criteria.
 * Ported from Angular: criteriaForm.criterias.filter(item => item.type === CRITERIA_TYPES.FREE_QUESTION).length
 */
export const countFreeQuestions = (criteria: IEvaluationFormCategoryWithCriteria['criteria']): number => {
	if (!criteria || !Array.isArray(criteria)) return 0;

	return criteria.filter((criterion) => criterion.type === CRITERIA_TYPES.FREE_QUESTION).length;
};

/**
 * Transforms a category for the API payload.
 * - Removes _id fields (UI-specific)
 * - Calculates number_of_free_questions
 * - Ensures weight is a number
 * - Cleans up criteria array
 */
const transformCategory = (category: IEvaluationFormCategoryWithCriteria): IEvaluationFormCategoryPayload => {
	const criteria = category.criteria || [];

	return {
		name: category.name,
		translations: category.translations,
		weight: Number(category.weight) || 0,
		criteria: criteria.map((criterion) => ({
			display_name: criterion.display_name,
			weight: Number(criterion.weight) || 0,
			type: criterion.type,
			optional: !!criterion.optional
		})),
		number_of_free_questions: countFreeQuestions(criteria)
	};
};

/**
 * Transforms the evaluation form data into the backend API payload format.
 *
 * This function:
 * 1. Removes UI-specific fields (selectedCategories, _id fields)
 * 2. Calculates number_of_free_questions for each category
 * 3. Ensures all numeric fields are proper numbers
 *
 * @param formData - The raw form data from react-hook-form
 * @returns The transformed payload ready for the API
 */
export const prepareEvaluationFormPayload = (formData: IEvaluationForm): IEvaluationFormPayload => {
	return {
		name: formData.name,
		categories: (formData.categories || []).map(transformCategory),
		evaluation_marking_criteria: (formData.evaluation_marking_criteria || []).map((criteria) => ({
			name: criteria.name,
			value: Number(criteria.value) || 0
		})),
		recommendation_options: formData.recommendation_options || []
	};
};
