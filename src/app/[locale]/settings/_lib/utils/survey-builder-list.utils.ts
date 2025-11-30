import {TranslationDetails} from '@bloovo/web-core/ui';
import {
	ISurvey,
	ISurveyCategory,
	ISurveyCategoryWithCriteria,
	ISurveyCategoryPayload,
	ISurveyPayload
} from '../models/survey-builder-list.interface';
import {
	CRITERIA_TYPES,
	PRINT_CSS_CLASSES
} from '../constants/survey-builder-list.constant';

/**
 * Normalizes a category or criteria name for comparison.
 * Converts to lowercase and trims whitespace.
 */
export const normalizeCategoryName = (name: string): string =>
	name.toLowerCase().trim();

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
const checkCategoryExists = (
	categoryName: string,
	categories: ISurveyCategory[]
): boolean => {
	const normalizedName = normalizeCategoryName(categoryName);

	return categories.some((cat) => {
		if (normalizeCategoryName(cat.name) === normalizedName) return true;

		if (cat.translations) {
			return Object.values(cat.translations).some(
				(translation: TranslationDetails) =>
					translation?.name &&
					normalizeCategoryName(translation.name) === normalizedName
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
 * Merges categories from API and surveyData by name.
 * Avoids duplicates by comparing names (case-insensitive).
 *
 * Priority: API categories (master data) are used first.
 * Custom categories from surveyData that don't exist in API are appended.
 *
 * Important: For categories that exist in both API and surveyData,
 * the API ID is used (from apiCategories array). This ensures
 * consistency when syncing selectedCategories with the form.
 */
export const mergeCategoriesByName = (
	apiCategories: ISurveyCategory[],
	surveyCategories?: ISurveyCategoryWithCriteria[]
): ISurveyCategory[] => {
	if (!apiCategories) return [];

	// Start with API categories - these are the master data source
	// Their IDs will be used for any matching categories
	const merged = [...apiCategories];
	const existingNames = new Set(
		apiCategories.map((cat) => normalizeCategoryName(cat.name))
	);

	// Add custom categories from surveyData that don't exist in API
	// These keep their original survey-specific IDs since there's no API equivalent
	surveyCategories?.forEach((surveyCategory) => {
		if (!existingNames.has(normalizeCategoryName(surveyCategory.name))) {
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
			const normalizedName = normalizeCategoryName(surveyCategory.name);
			const matched = mergedCategories.find(
				(cat) => normalizeCategoryName(cat.name) === normalizedName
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
			type: CRITERIA_TYPES.WEIGHTED_QUESTION
		}
	],
	weight: undefined,
	number_of_free_questions: undefined
});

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

/**
 * Replaces template variables in a layout template string.
 * Variables are in the format ${variable_name}.
 *
 * @param template - The HTML template string
 * @param variables - Object with variable names as keys and replacement values
 * @returns The processed template with variables replaced
 */
export const replaceTemplateVariables = (
	template: string,
	variables: Record<string, string>
): string => {
	return Object.entries(variables).reduce(
		(result, [key, value]) =>
			result.replace(new RegExp(`\\$\\{${key}\\}`, 'g'), value),
		template
	);
};

/**
 * Splits a layout template on the ${content} placeholder.
 * Returns the parts before and after the content placeholder.
 *
 * @param template - The HTML template string
 * @returns Object with beforeContent and afterContent parts
 */
export const splitTemplateOnContent = (
	template: string
): {beforeContent: string; afterContent: string} => {
	const contentPlaceholder = '${content}';
	const parts = template.split(contentPlaceholder);

	return {
		beforeContent: parts[0] || '',
		afterContent: parts[1] || ''
	};
};

/**
 * Prints only the specified element content.
 * Temporarily hides all other page content during printing.
 *
 * @param elementId - The ID of the element to print
 * @see Angular: master-web/src/app/shared/utilities/print.ts
 */
export const printSurveyContent = (elementId: string): void => {
	const element = document.getElementById(elementId);

	if (!element) {
		window.print();

		return;
	}

	const clonedContent = element.cloneNode(true) as HTMLElement;
	const originalBodyClass = document.body.className;
	const bodyChildren = document.querySelectorAll('body > *');

	// Hide all body children
	bodyChildren.forEach((child) => {
		child.classList.add(PRINT_CSS_CLASSES.HIDE_ON_PRINT);
	});

	// Create print container and append cloned content
	const printContainer = document.createElement('div');
	printContainer.className = PRINT_CSS_CLASSES.PRINT_ONLY;
	printContainer.appendChild(clonedContent);
	document.body.appendChild(printContainer);
	document.body.className = 'bg-white';

	// Print
	window.print();

	// Cleanup: restore original state
	document.body.className = originalBodyClass;
	printContainer.remove();
	bodyChildren.forEach((child) => {
		child.classList.remove(PRINT_CSS_CLASSES.HIDE_ON_PRINT);
	});
};
