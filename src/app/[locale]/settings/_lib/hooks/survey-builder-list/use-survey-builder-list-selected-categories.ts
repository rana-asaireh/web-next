import {useCallback, useEffect, useRef} from 'react';
import {useFieldArray, useFormContext, useWatch} from 'react-hook-form';
import {
	ISurvey,
	IUseSurveyBuilderListSelectedCategoriesHookReturn,
	IUseSurveyBuilderListSelectedCategoriesParams
} from '@settings/_lib/models/survey-builder-list.interface';
import {createDefaultCategoryFormData} from '@settings/_lib/utils/survey-builder-list.utils';

/**
 * Custom hook for managing selected categories field array.
 *
 * This hook handles:
 * - Field array management for categories
 * - Synchronization between checkbox selections and field array
 * - Category removal functionality
 *
 * @param params - Hook parameters containing formCategories
 * @returns Field array data and remove function
 */
export const useSurveyBuilderListSelectedCategories = ({
	formCategories
}: IUseSurveyBuilderListSelectedCategoriesParams): IUseSurveyBuilderListSelectedCategoriesHookReturn => {
	const {control, setValue} = useFormContext<ISurvey>();

	// Track previous selection state for comparison
	const previousSelectedIdsRef = useRef<string[]>([]);

	const {
		fields: surveyCategoriesFields,
		append,
		remove
	} = useFieldArray({
		control,
		name: 'categories'
	});

	const formSelectedCategoryIds =
		useWatch({
			control,
			name: 'selectedCategories'
		}) || [];

	/**
	 * Returns IDs that are in currentIds but not in previousIds (newly added).
	 */
	const getNewlyAddedIds = useCallback(
		(currentIds: string[], previousIds: string[]): string[] =>
			currentIds.filter((id) => !previousIds.includes(id)),
		[]
	);

	/**
	 * Returns IDs that are in previousIds but not in currentIds (removed).
	 */
	const getRemovedIds = useCallback(
		(currentIds: string[], previousIds: string[]): string[] =>
			previousIds.filter((id) => !currentIds.includes(id)),
		[]
	);

	/**
	 * Checks if a category already exists in the field array.
	 * Used to prevent duplicate entries when syncing selections with field array.
	 */
	const isCategoryInFieldArray = useCallback(
		(categoryId: string): boolean =>
			surveyCategoriesFields.some(({_id}) => _id === categoryId),
		[surveyCategoriesFields]
	);

	/**
	 * Appends new categories to the field array.
	 * Each category is initialized with default form data structure.
	 * Skips categories that already exist (e.g., from edit mode initialization).
	 */
	const addNewCategories = useCallback(
		(categoryIdsToAdd: string[]): void => {
			categoryIdsToAdd.forEach((categoryId) => {
				// Skip if category already exists (prevents duplicates in edit mode)
				if (isCategoryInFieldArray(categoryId)) return;

				const category = formCategories.find(
					(cat) => cat._id === categoryId
				);
				if (category) {
					append(createDefaultCategoryFormData(category));
				}
			});
		},
		[formCategories, append, isCategoryInFieldArray]
	);

	/**
	 * Removes deselected categories from the field array.
	 * Processes indices in reverse order to maintain correct positions during removal.
	 */
	const removeDeselectedCategories = useCallback(
		(categoryIdsToRemove: string[]): void => {
			const indicesToRemove = surveyCategoriesFields
				.map((field, index) =>
					categoryIdsToRemove.includes(field._id) ? index : -1
				)
				.filter((index) => index !== -1)
				.reverse();
			indicesToRemove.forEach((index) => remove(index));
		},
		[surveyCategoriesFields, remove]
	);

	/**
	 * Removes a category from the selection by updating selectedCategories.
	 * The sync effect will automatically remove the corresponding entry from the field array.
	 */
	const removeCategory = useCallback(
		(categoryId: string): void => {
			const updatedSelectedIds = formSelectedCategoryIds.filter(
				(id) => id !== categoryId
			);
			setValue('selectedCategories', updatedSelectedIds);
		},
		[formSelectedCategoryIds, setValue]
	);

	// Sync checkbox selections with field array
	useEffect(() => {
		// Skip sync until categories are loaded from API
		if (!formCategories.length) return;

		// Get previous and current selection states
		const previousSelectedIds = previousSelectedIdsRef.current;
		const currentSelectedIds = formSelectedCategoryIds;

		// Calculate what changed since last sync
		const newlyAddedIds = getNewlyAddedIds(
			currentSelectedIds,
			previousSelectedIds
		);
		const removedIds = getRemovedIds(
			currentSelectedIds,
			previousSelectedIds
		);

		// Sync field array with checkbox selections
		if (newlyAddedIds.length) addNewCategories(newlyAddedIds);
		if (removedIds.length) removeDeselectedCategories(removedIds);

		// Update ref to track current state for next comparison
		previousSelectedIdsRef.current = currentSelectedIds;
	}, [
		formSelectedCategoryIds,
		formCategories,
		addNewCategories,
		removeDeselectedCategories
	]);

	return {
		surveyCategoriesFields,
		removeCategory
	};
};
