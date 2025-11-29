import {useCallback, useState} from 'react';
import {FieldValues, useFieldArray, useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useRouter} from 'next/navigation';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {showSuccessToast} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {SURVEY_BUILDER_LIST_ROUTES} from '@settings/_lib/constants/routes.constants';
import {
	ISurvey,
	ISurveyCategory,
	IUseSurveyBuilderListFormReturn
} from '@settings/_lib/models/survey-builder-list.interface';
import {
	checkCategoryExistsByObject,
	transformSurveyPayload
} from '@settings/_lib/utils/survey-builder-list.utils';
import {useSurveyBuilderListSchemas} from './use-survey-builder-list-schemas';
import {useSurveyCategoryInitialization} from './use-survey-category-initialization';
import {useSyncCategoriesWithFields} from './use-sync-categories-with-fields';
import {useSurveyBuilderListFormValidation} from './use-survey-builder-list-form-validation';
import {useSurveyBuilderListActions} from './use-survey-builder-list-actions';

/**
 * Main form hook for the Survey Builder feature.
 *
 * This hook orchestrates all form-related functionality:
 * - Form state management (react-hook-form)
 * - Category selection and management
 * - Form validation
 * - Form submission (create/update)
 *
 * @param surveyData - Existing survey data for edit mode (optional)
 * @returns Form state, handlers, and schemas
 */
export const useSurveyBuilderListForm = (
	surveyData?: ISurvey
): IUseSurveyBuilderListFormReturn => {
	const router = useRouter();
	const t = useTranslations('survey_builder_list');
	const {setErrors} = useError();
	const isEditMode = Boolean(surveyData);
	const [formCategories, setFormCategories] = useState<ISurveyCategory[]>([]);
	const {surveyBuilderActions} = useSurveyBuilderListActions();
	const {data: apiCategories, isLoading: isLoadingMainCategories} =
		useKbFetch<ISurveyCategory[]>({
			url: SURVEY_BUILDER_API_LINKS.GET_CATEGORIES
		});
	const {inputSchemaForValidation, categorySelectionSchema} =
		useSurveyBuilderListSchemas(formCategories);
	const form = useZodForm<ISurvey>({
		inputSchema: inputSchemaForValidation,
		validateDependencyFields: true,
		defaultValues: {
			...{
				survey_marking_criteria: [{name: '', value: undefined}],
				recommendation_options: []
			},
			...(surveyData || {})
		}
	});
	const {validate} = useSurveyBuilderListFormValidation({t});
	const {
		fields: surveyCategoriesFields,
		append,
		remove
	} = useFieldArray({
		control: form.control,
		name: 'categories'
	});
	const formSelectedCategoryIds =
		useWatch({
			control: form.control,
			name: 'selectedCategories'
		}) || [];

	// Initialize and merge categories from API and survey data
	useSurveyCategoryInitialization({
		apiCategories,
		surveyData,
		form,
		setFormCategories
	});

	// Sync checkbox selections with field array
	useSyncCategoriesWithFields({
		formSelectedCategoryIds,
		formCategories,
		surveyCategoriesFields,
		append,
		remove
	});

	/**
	 * Adds a new custom category to the available categories list.
	 * Returns false if a category with the same name already exists.
	 */
	const addCategory = useCallback(
		(category: ISurveyCategory): boolean => {
			const categoryExists = checkCategoryExistsByObject(
				category,
				formCategories
			);
			if (categoryExists) {
				return false;
			}
			setFormCategories((prev) => [...prev, category]);

			return true;
		},
		[formCategories]
	);

	/**
	 * Removes a category from the selection by updating selectedCategories.
	 * The field array sync will automatically remove the corresponding entry.
	 */
	const removeCategory = useCallback(
		(categoryId: string): void => {
			const currentSelectedIds =
				form.getValues('selectedCategories') || [];
			const updatedSelectedIds = currentSelectedIds.filter(
				(id) => id !== categoryId
			);
			form.setValue('selectedCategories', updatedSelectedIds);
		},
		[form]
	);

	/**
	 * Submits the survey to the API (create or update).
	 * Uses surveyBuilderActions from the actions hook for API calls.
	 */
	const submitSurvey = async (data: ISurvey): Promise<void> => {
		// Transform payload to match backend expectations
		const payload = transformSurveyPayload(data);

		// Get actions with survey ID for update mode
		const actions = surveyBuilderActions({id: surveyData?._id});

		// Call appropriate action based on mode
		if (isEditMode) {
			await actions.update(payload);
		} else {
			await actions.create(payload);
		}
	};

	/**
	 * Handles post-submission success actions.
	 */
	const handleSubmitSuccess = async (): Promise<void> => {
		// Revalidate cache
		await revalidateByBaseApiKeys({
			keysToRevalidate: [SURVEY_BUILDER_API_LINKS.GET_ALL]
		});

		// Show success message
		const messageKey = isEditMode
			? 'survey_updated_successfully'
			: 'survey_created_successfully';
		showSuccessToast({message: t(messageKey)});

		// Navigate to list
		handleRouting({
			targetUrl: SURVEY_BUILDER_LIST_ROUTES.LIST,
			router
		});
	};

	/**
	 * Handles form submission for both create and update operations.
	 *
	 * Flow:
	 * 1. Run custom validations
	 * 2. Transform payload for API
	 * 3. Submit to API
	 * 4. Revalidate cache
	 * 5. Show success message
	 * 6. Navigate to list
	 */
	const onSubmit = useCallback(
		async (data: FieldValues) => {
			// Step 1: Run custom validations
			const isValid = validate(data as ISurvey);
			if (!isValid) return;

			try {
				// Step 2: Submit to API
				await submitSurvey(data as ISurvey);

				// Step 3: Revalidate cache and show success
				await handleSubmitSuccess();
			} catch (error) {
				setErrors(error as Errors);
			}
		},
		[isEditMode, surveyData, router, t, validate, setErrors]
	);

	return {
		form,
		formCategories,
		isLoadingMainCategories,
		surveyCategoriesFields,
		addCategory,
		removeCategory,
		onSubmit,
		categorySelectionSchema
	};
};
