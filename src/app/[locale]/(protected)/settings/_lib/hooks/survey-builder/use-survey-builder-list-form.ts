import {useRef, useState} from 'react';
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
import {checkCategoryExists, prepareSurveyPayload} from '@settings/_lib/utils/survey-builder-list.utils';
import {CRITERIA_TYPES} from '@settings/_lib/constants/survey-builder.constant';
import {useSurveyBuilderListSchemas} from './use-survey-builder-list-schemas';
import {useSurveyBuilderListFormValidation} from './use-survey-builder-list-form-validation';
import {useSurveyBuilderListActions} from './use-survey-builder-list-actions';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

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
	const prevSelectedCategoryIdsRef = useRef<string[]>(surveyData?.selectedCategories || []);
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
		const categoryExists = checkCategoryExists(category.name, formCategories);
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

	const removeItemFromFieldArray = (categoryId: string): boolean => {
		const indexToRemove = categoriesFields.findIndex((field) => field._id === categoryId);
		if (indexToRemove !== -1) {
			remove(indexToRemove);

			return true;
		}

		return false;
	};

	const onCategoryChange = () => {
		const prev = prevSelectedCategoryIdsRef.current;
		const current = form.getValues('selectedCategories') || [];
		const isAdd = current.length > prev.length;

		if (isAdd) {
			// last item in Array is the added one
			const addedId = current[current.length - 1]; // last one
			// find add category object by _id
			const category = formCategories.find(({_id}) => _id === addedId);
			if (!category) return;
			// if i put 0 as default, it put it in input as initial value, so i use this hack
			const defaultEmptyNumberField = '' as unknown as number;
			append({
				_id: category._id,
				name: category.name,
				translations: category.translations,
				criteria: [
					{
						_id: '',
						display_name: '',
						weight: defaultEmptyNumberField,
						type: CRITERIA_TYPES.WEIGHTED_QUESTION
					}
				],
				weight: defaultEmptyNumberField,
				number_of_free_questions: defaultEmptyNumberField
			});
		} else {
			const removedId = prev.find((id) => !current.includes(id));
			if (!removedId) return;

			removeItemFromFieldArray(removedId);
		}

		prevSelectedCategoryIdsRef.current = current;
	};

	const removeCategory = (categoryId: string): void => {
		removeItemFromFieldArray(categoryId);

		// Find matching checkbox ID in formCategories (uses synthetic IDs like "category-1-General")
		const matchedCategory = formCategories.find(({_id}) => _id === categoryId);
		if (matchedCategory) {
			const currentSelectedIds = form.getValues('selectedCategories') || [];
			const updatedSelectedIds = currentSelectedIds.filter((id) => id !== matchedCategory._id);
			form.setValue('selectedCategories', updatedSelectedIds);
			// Keep ref in sync to prevent stale state when toggling checkboxes
			prevSelectedCategoryIdsRef.current = updatedSelectedIds;
		}
	};

	const submitSurvey = async (data: ISurvey): Promise<void> => {
		// Transform payload to match backend expectations
		const payload = prepareSurveyPayload(data);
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
		await revalidateByBaseApiKeys({
			keysToRevalidate: [
				SURVEY_BUILDER_API_LINKS.GET_ALL_SURVEYS,
				...(surveyData?._id ? [SURVEY_BUILDER_API_LINKS.GET_SURVEY_BY_ID(surveyData._id)] : [])
			],
			revalidate: true
		});
		const messageKey = isEditMode ? 'survey_updated_successfully' : 'survey_created_successfully';
		showSuccessToast({message: t(messageKey)});
		redirectToPreviousRoute({defaultRoute: getRouteWithLocale({route: SETTINGS_SURVEY_BUILDER_ROUTES.LIST})});
	};

	// Handles form submission for both create and update operations.
	const onSubmit = async (data: FieldValues) => {
		// Step 1: Run custom validations
		const isValid = validate(data as ISurvey);
		if (!isValid) return;

		setIsSubmitting(true);
		try {
			await submitSurvey(data as ISurvey);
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
