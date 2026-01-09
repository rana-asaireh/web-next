import {useState} from 'react';
import {FieldValues, useFieldArray} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useRouter} from 'next/navigation';
import {Errors} from '@bloovo/web-core/models';
import {useError, useRouteHistory} from '@bloovo/web-core/hooks';
import {showSuccessToast} from '@bloovo/web-core/utils';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {SETTINGS_SURVEY_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import {
	ISurvey,
	ISurveyCategory,
	ISurveyBuilderListFormParams,
	IUseSurveyBuilderListFormReturn
} from '@settings/_lib/models/survey-builder.interface';
import {checkCategoryExistsByObject, prepareSurveyPayload} from '@settings/_lib/utils/survey-builder-list.utils';
import {CRITERIA_TYPES} from '@settings/_lib/constants/survey-builder-list.constant';
import {useSurveyBuilderListSchemas} from './use-survey-builder-list-schemas';
import {useSurveyBuilderListFormValidation} from './use-survey-builder-list-form-validation';
import {useSurveyBuilderListActions} from './use-survey-builder-list-actions';
import {revalidateByBaseApiKeys} from '@/app/[locale]/(core-adapter)/_lib/utils/swr';

/**
 * Main form hook for the Survey Builder feature.
 *
 * This hook orchestrates all form-related functionality:
 * - Form state management (react-hook-form)
 * - Category selection and management
 * - Form validation
 * - Form submission (create/update)
 *
 * Note: Categories field array and sync logic are handled directly within this hook
 * using direct callbacks for simpler state management.
 *
 * @param surveyData - Existing survey data for edit mode (optional)
 * @returns Form state, handlers, and schemas
 */
export const useSurveyBuilderListForm = ({
	surveyData,
	categories
}: ISurveyBuilderListFormParams): IUseSurveyBuilderListFormReturn => {
	const router = useRouter();
	const {redirectToPreviousRoute} = useRouteHistory({router});
	const t = useTranslations('survey_builder');
	const {setErrors} = useError();
	const isEditMode = Boolean(surveyData);
	const [formCategories, setFormCategories] = useState<ISurveyCategory[]>(categories);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const {surveyBuilderActions} = useSurveyBuilderListActions();
	const {inputSchemaForValidation, categorySelectionSchema} = useSurveyBuilderListSchemas(formCategories);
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
	const {validate} = useSurveyBuilderListFormValidation();

	/**
	 * Adds a new custom category to the available categories list.
	 * Returns false if a category with the same name already exists.
	 */
	const addCategory = (category: ISurveyCategory): boolean => {
		const categoryExists = checkCategoryExistsByObject(category, formCategories);
		if (categoryExists) {
			return false;
		}
		setFormCategories((prev) => [...prev, category]);

		return true;
	};

	// Field array for managing categories
	const {
		fields: categoriesFields,
		append,
		remove
	} = useFieldArray({
		control: form.control,
		name: 'categories'
	});

	/**
	 * Handles category checkbox change events.
	 * Directly manages the categories field array instead of using useWatch + useEffect.
	 * This is a simpler pattern inspired by the Angular implementation.
	 */
	const onCategoryChange = () => {
		const selectedIds = form.getValues('selectedCategories') || [];
		const currentCategoryIds = categoriesFields.map((field) => field._id);

		// Find newly selected categories (in selectedIds but not in field array)
		const newlySelectedIds = selectedIds.filter((id: string) => !currentCategoryIds.includes(id));

		// Find deselected categories (in field array but not in selectedIds)
		const deselectedIds = currentCategoryIds.filter((id) => !selectedIds.includes(id));

		// Add newly selected categories
		newlySelectedIds.forEach((categoryId: string) => {
			const category = formCategories.find((cat) => cat._id === categoryId);
			if (category) {
				append({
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
			}
		});

		// Remove deselected categories (in reverse to maintain indices)
		const indicesToRemove = categoriesFields
			.map((field, index) => (deselectedIds.includes(field._id) ? index : -1))
			.filter((index) => index !== -1)
			.reverse();
		indicesToRemove.forEach((index) => remove(index));
	};

	/**
	 * Removes a category from both the field array and selectedCategories.
	 * Also updates the selectedCategories checkbox state to stay in sync.
	 */
	const removeCategory = (categoryId: string): void => {
		// Remove from field array
		const indexToRemove = categoriesFields.findIndex((field) => field._id === categoryId);
		if (indexToRemove !== -1) {
			remove(indexToRemove);
		}

		// Also update selectedCategories to keep checkbox in sync
		const currentSelectedIds = form.getValues('selectedCategories') || [];
		const updatedSelectedIds = currentSelectedIds.filter((id) => id !== categoryId);
		form.setValue('selectedCategories', updatedSelectedIds);
	};

	/**
	 * Submits the survey to the API (create or update).
	 * Uses surveyBuilderActions from the actions hook for API calls.
	 */
	const submitSurvey = async (data: ISurvey): Promise<void> => {
		// Transform payload to match backend expectations
		const payload = prepareSurveyPayload(data);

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
			keysToRevalidate: [SURVEY_BUILDER_API_LINKS.GET_ALL_SURVEYS]
		});

		// Show success message
		const messageKey = isEditMode ? 'survey_updated_successfully' : 'survey_created_successfully';
		showSuccessToast({message: t(messageKey)});

		// Navigate to list only when creating (not updating)
		if (!isEditMode) {
			redirectToPreviousRoute({defaultRoute: SETTINGS_SURVEY_BUILDER_ROUTES.LIST});
		}
	};

	// Handles form submission for both create and update operations.
	const onSubmit = async (data: FieldValues) => {
		// Step 1: Run custom validations
		const isValid = validate(data as ISurvey);
		if (!isValid) return;

		setIsSubmitting(true);
		try {
			// Step 2: Submit to API
			await submitSurvey(data as ISurvey);

			// Step 3: Revalidate cache and show success
			await handleSubmitSuccess();
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsSubmitting(false);
		}
	};

	return {
		form,
		formCategories,
		isSubmitting,
		categorySelectionSchema,
		categoriesFields,
		addCategory,
		onSubmit,
		onCategoryChange,
		removeCategory
	};
};
