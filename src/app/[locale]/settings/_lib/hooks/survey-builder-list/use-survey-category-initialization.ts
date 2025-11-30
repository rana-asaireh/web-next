import {useEffect} from 'react';
import {UseFormReturn} from 'react-hook-form';
import {
	ISurvey,
	ISurveyCategory,
	ISurveyCategoryWithCriteria,
	IUseSurveyCategoryInitializationParams
} from '@settings/_lib/models/survey-builder-list.interface';
import {
	extractSelectedCategoryIds,
	mergeCategoriesByName,
	normalizeCategoryName
} from '@settings/_lib/utils/survey-builder-list.utils';

/**
 * Custom hook that handles category initialization and merging.
 *
 * This hook is responsible for:
 * 1. Merging API categories with existing survey categories (for edit mode)
 * 2. Updating the formCategories state with the merged list
 * 3. Syncing form values with correct category IDs from the merged list
 *
 * The merging process ensures:
 * - API categories take priority (master data)
 * - Survey-specific categories are preserved if not in API
 * - Category IDs are consistent across the form
 *
 * @param params - Hook parameters
 */
export const useSurveyCategoryInitialization = ({
	apiCategories,
	surveyData,
	form,
	setFormCategories
}: IUseSurveyCategoryInitializationParams): void => {
	useEffect(() => {
		if (!apiCategories) return;

		// Step 1: Merge API categories (master data) with survey-specific categories
		// API categories take priority. Custom categories from survey are preserved.
		// Note: IDs may differ between API and survey data for the same category name.
		// Example: "Technical Competencies" may have:
		//   - API ID: "60db6790749d4f002582cd4b"
		//   - Survey ID: "692c724e1ff53d3ee9487e6b"
		// After merging, we use the API ID for consistency.
		const mergedCategories = mergeCategoriesByName(
			apiCategories,
			surveyData?.categories
		);
		setFormCategories(mergedCategories);

		// Step 2: In edit mode, sync form values to use consistent IDs from merged list
		// This ensures selectedCategories and categories[]._id use the same IDs
		if (surveyData?.categories?.length) {
			syncFormWithMergedCategories({
				surveyCategories: surveyData.categories,
				mergedCategories,
				form
			});
		}
	}, [apiCategories, surveyData, form, setFormCategories]);
};

/**
 * Syncs form values with the merged category list.
 *
 * This ensures that:
 * - selectedCategories contains the correct IDs from the merged list
 * - Existing category data in the form has matching IDs
 */
const syncFormWithMergedCategories = ({
	surveyCategories,
	mergedCategories,
	form
}: {
	surveyCategories: ISurveyCategoryWithCriteria[];
	mergedCategories: ISurveyCategory[];
	form: UseFormReturn<ISurvey>;
}): void => {
	// Extract correct IDs by matching category names
	const correctCategoryIds = extractSelectedCategoryIds(
		surveyCategories,
		mergedCategories
	);
	form.setValue('selectedCategories', correctCategoryIds);

	// Update existing categories in form with correct IDs
	updateCategoryIdsInForm({form, mergedCategories});
};

/**
 * Updates the _id field of existing categories in the form
 * to match the IDs from the merged category list.
 *
 * This is necessary because survey data might have different IDs
 * than the master category list from the API.
 */
const updateCategoryIdsInForm = ({
	form,
	mergedCategories
}: {
	form: UseFormReturn<ISurvey>;
	mergedCategories: ISurveyCategory[];
}): void => {
	const currentCategories = form.getValues('categories');
	if (!currentCategories?.length) return;

	const updatedCategories = currentCategories.map((category) => {
		const matchedCategory = findCategoryByName(
			category.name,
			mergedCategories
		);

		return matchedCategory
			? {...category, _id: matchedCategory._id}
			: category;
	});

	form.setValue('categories', updatedCategories);
};

/**
 * Finds a category in the list by name (case-insensitive).
 */
const findCategoryByName = (
	name: string,
	categories: ISurveyCategory[]
): ISurveyCategory | undefined => {
	const normalizedName = normalizeCategoryName(name);

	return categories.find(
		({name}) => normalizeCategoryName(name) === normalizedName
	);
};
