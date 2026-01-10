import {useMemo} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {ISurvey, ISurveyCategory, IUseSurveyBuilderDataReturn} from '@settings/_lib/models/survey-builder.interface';
import {
	extractSelectedCategoryIds,
	mergeCategoriesByName,
	normalizeCategoryName
} from '@settings/_lib/utils/survey-builder-list.utils';

/**
 * Custom hook that handles survey data fetching for both create and update pages.
 *
 * This hook:
 * - Fetches survey details by ID (only if ID is provided)
 * - Always fetches main categories
 * - Merges categories from API and survey data (unique by name)
 * - Returns categories with generated _id for form management
 *
 * @param id - Survey ID for update mode (optional)
 * @returns Survey data, merged categories, and loading state
 */
export const useSurveyBuilderData = (id?: string): IUseSurveyBuilderDataReturn => {
	const {data: surveyData, isLoading: isLoadingSurveyData} = useKbFetch<ISurvey>({
		url: SURVEY_BUILDER_API_LINKS.GET_SURVEY_BY_ID(id || ''),
		shouldHitApi: !!id
	});

	const {data: mainCategories, isLoading: isLoadingMainCategories} = useKbFetch<ISurveyCategory[]>({
		url: SURVEY_BUILDER_API_LINKS.GET_SURVEY_CATEGORIES
	});

	// contains categories from categories list api and categories from survey data with unique _id for form management
	const categories = useMemo((): ISurveyCategory[] => {
		if (!mainCategories) return [];

		// Merge categories from API and survey data (unique by name)
		const mergedCategories = mergeCategoriesByName(mainCategories, surveyData?.categories);

		// Return categories with generated _id for form management
		return mergedCategories.map(({name, translations}, index) => ({
			_id: `category-${index}-${name}`,
			name,
			translations
		}));
	}, [mainCategories, surveyData?.categories]);

	const selectedCategories = useMemo((): string[] => {
		if (!surveyData?.categories || !categories.length) return [];

		return extractSelectedCategoryIds(surveyData.categories, categories);
	}, [surveyData?.categories, categories]);

	// format survey data to include selectedCategories and updated categories with correct ids (from merged list)
	const formattedSurveyData = useMemo((): ISurvey | undefined => {
		if (!surveyData) return undefined;

		return {
			...surveyData,
			selectedCategories,
			categories: surveyData.categories.map((category) => {
				const matchedCategory = categories.find(
					(cat) => normalizeCategoryName(cat.name) === normalizeCategoryName(category.name)
				);

				return {...category, _id: matchedCategory?._id ?? category._id};
			})
		};
	}, [surveyData, selectedCategories, categories]);

	const isLoading = isLoadingMainCategories || isLoadingSurveyData;

	return {
		surveyData: formattedSurveyData,
		categories,
		isLoading
	};
};
