import {useEffect} from 'react';
import {IUseSyncCategoriesWithFieldsParams} from '@settings/_lib/models/survey-builder-list.interface';
import {
	createDefaultCategoryFormData,
	getIdsToAdd,
	getIndicesToRemove
} from '@settings/_lib/utils/survey-builder-list.utils';

/**
 * Custom hook that synchronizes selected category checkboxes with the form field array.
 *
 * This hook maintains bidirectional sync between:
 * - `selectedCategories` (checkbox values - array of category IDs)
 * - `categories` field array (actual form data for each category)
 *
 * When a user:
 * - Checks a category: A new entry is appended to the field array with default values
 * - Unchecks a category: The corresponding entry is removed from the field array
 *
 * @param params - Hook parameters containing form state and field array methods
 */
export const useSyncCategoriesWithFields = ({
	formSelectedCategoryIds,
	formCategories,
	surveyCategoriesFields,
	append,
	remove
}: IUseSyncCategoriesWithFieldsParams): void => {
	useEffect(() => {
		// Skip if categories haven't loaded yet
		if (!formCategories.length) return;

		// Get current field IDs for comparison
		const currentFieldIds = surveyCategoriesFields.map(
			(field) => field._id
		);

		// Step 1: Add newly selected categories to the field array
		const idsToAdd = getIdsToAdd(formSelectedCategoryIds, currentFieldIds);
		appendNewCategories({idsToAdd, formCategories, append});

		// Step 2: Remove deselected categories from the field array
		const indicesToRemove = getIndicesToRemove(
			surveyCategoriesFields,
			formSelectedCategoryIds
		);
		removeCategories({indicesToRemove, remove});
	}, [
		formSelectedCategoryIds,
		formCategories,
		surveyCategoriesFields,
		append,
		remove
	]);
};

/**
 * Appends newly selected categories to the field array.
 * Creates default form data for each new category.
 */
const appendNewCategories = ({
	idsToAdd,
	formCategories,
	append
}: {
	idsToAdd: string[];
	formCategories: IUseSyncCategoriesWithFieldsParams['formCategories'];
	append: IUseSyncCategoriesWithFieldsParams['append'];
}): void => {
	idsToAdd.forEach((categoryId) => {
		const category = formCategories.find((cat) => cat._id === categoryId);
		if (category) {
			append(createDefaultCategoryFormData(category));
		}
	});
};

/**
 * Removes deselected categories from the field array.
 * Indices are processed in reverse order to maintain correct positions during removal.
 */
const removeCategories = ({
	indicesToRemove,
	remove
}: {
	indicesToRemove: number[];
	remove: IUseSyncCategoriesWithFieldsParams['remove'];
}): void => {
	indicesToRemove.forEach((index) => remove(index));
};
