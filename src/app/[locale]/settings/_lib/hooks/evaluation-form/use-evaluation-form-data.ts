import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {EVALUATION_FORM_API_LINKS} from '@settings/_lib/constants/api';
import {
	IEvaluationForm,
	IEvaluationFormCategory,
	IEvaluationFormCategoryWithCriteria,
	IUseEvaluationFormDataReturn
} from '@settings/_lib/models/evaluation-form.interface';
import {
	extractSelectedCategoryIds,
	mergeCategoriesByName,
	normalizeCategoryName
} from '@settings/_lib/utils/evaluation-form.utils';

/**
 * Custom hook that handles evaluation form data fetching for both create and update pages.
 *
 * This hook:
 * - Fetches evaluation form details by ID (only if ID is provided)
 * - Always fetches main categories
 * - Merges categories from API and evaluation form data (unique by name)
 * - Returns categories with generated _id for form management
 *
 * @param id - Evaluation Form ID for update mode (optional)
 * @returns Evaluation Form data, merged categories, and loading state
 */
export const useEvaluationFormData = (id?: string): IUseEvaluationFormDataReturn => {
	const {data: evaluationFormData, isLoading: isLoadingEvaluationFormData} = useKbFetch<IEvaluationForm>({
		url: EVALUATION_FORM_API_LINKS.GET_BY_ID(id!),
		shouldHitApi: !!id
	});

	const {data: mainCategories, isLoading: isLoadingMainCategories} = useKbFetch<IEvaluationFormCategory[]>({
		url: EVALUATION_FORM_API_LINKS.GET_MAIN_CATEGORIES
	});

	// contains categories from categories list api and categories from evaluation form data with unique _id for form management
	const getMergedUniqueCategories = (
		mainCategories?: IEvaluationFormCategory[],
		evaluationFormCategories?: IEvaluationFormCategoryWithCriteria[]
	): IEvaluationFormCategory[] => {
		if (!mainCategories) return [];

		const mergedCategories = mergeCategoriesByName(mainCategories, evaluationFormCategories);

		return mergedCategories.map(({name, translations}, index) => ({
			_id: `category-${index}-${name}`,
			name,
			translations
		}));
	};

	const categories = getMergedUniqueCategories(mainCategories, evaluationFormData?.categories);
	const selectedCategories = extractSelectedCategoryIds(evaluationFormData?.categories, categories);
	// format evaluation form data to include selectedCategories and updated categories with correct ids (from merged list)
	const formattedEvaluationFormData = evaluationFormData
		? {
				...evaluationFormData,
				selectedCategories,
				categories: evaluationFormData.categories.map((category) => {
					const matchedCategory = categories.find(
						(cat) => normalizeCategoryName(cat.name) === normalizeCategoryName(category.name)
					);

					return {...category, _id: matchedCategory?._id ?? category._id};
				})
			}
		: ({} as IEvaluationForm);

	const isLoading = isLoadingMainCategories || isLoadingEvaluationFormData;

	return {
		evaluationFormData: formattedEvaluationFormData,
		categories,
		isLoading
	};
};
