import {useRef, useState} from 'react';
import {FieldValues, useFieldArray} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useRouter} from 'next/navigation';
import {Errors} from '@bloovo/web-core/models';
import {useError, useRouteHistory} from '@bloovo/web-core/hooks';
import {showSuccessToast} from '@bloovo/web-core/utils';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {EVALUATION_FORM_API_LINKS} from '@settings/_lib/constants/api';
import {SETTINGS_EVALUATION_FORM_ROUTES} from '@settings/_lib/constants/routes.constants';
import {
	IEvaluationForm,
	IEvaluationFormCategory,
	IEvaluationFormListFormParams,
	IUseEvaluationFormListFormReturn
} from '@settings/_lib/models/evaluation-form.interface';
import {checkCategoryExists, prepareEvaluationFormPayload} from '@settings/_lib/utils/evaluation-form.utils';
import {CRITERIA_TYPES} from '@settings/_lib/constants/evaluation-form.constant';
import {useEvaluationFormListSchemas} from './use-evaluation-form-list-schemas';
import {useEvaluationFormListFormValidation} from './use-evaluation-form-list-form-validation';
import {useEvaluationFormListActions} from './use-evaluation-form-list-actions';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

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
 * @param evaluationFormData - Existing evaluation form data for edit mode (optional)
 * @returns Form state, handlers, and schemas
 */
export const useEvaluationFormListForm = ({
	evaluationFormData,
	categories
}: IEvaluationFormListFormParams): IUseEvaluationFormListFormReturn => {
	const router = useRouter();
	const {redirectToPreviousRoute} = useRouteHistory({router});
	const t = useTranslations('evaluation_form');
	const {setErrors} = useError();
	const isEditMode = Boolean(evaluationFormData);
	const [formCategories, setFormCategories] = useState<IEvaluationFormCategory[]>(categories);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const {evaluationFormActions} = useEvaluationFormListActions();
	const prevSelectedCategoryIdsRef = useRef<string[]>(evaluationFormData?.selectedCategories || []);
	const {inputSchemaForValidation, categorySelectionSchema} = useEvaluationFormListSchemas(formCategories);
	const form = useZodForm<IEvaluationForm>({
		inputSchema: inputSchemaForValidation,
		validateDependencyFields: true,
		defaultValues: {
			...{
				evaluation_marking_criteria: [{name: '', value: undefined}],
				recommendation_options: []
			},
			...(evaluationFormData || {})
		}
	});
	const {validate} = useEvaluationFormListFormValidation();

	/**
	 * Adds a new custom category to the available categories list.
	 * Returns false if a category with the same name already exists.
	 */
	const addCategory = (category: IEvaluationFormCategory): boolean => {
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
		remove,
		move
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

	const moveCategoryUp = (index: number): void => {
		if (index > 0) {
			move(index, index - 1);
		}
	};

	const moveCategoryDown = (index: number): void => {
		if (index < categoriesFields.length - 1) {
			move(index, index + 1);
		}
	};

	const submitEvaluationForm = async (data: IEvaluationForm): Promise<void> => {
		// Transform payload to match backend expectations
		const payload = prepareEvaluationFormPayload(data);
		const actions = evaluationFormActions({id: evaluationFormData?._id});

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
				EVALUATION_FORM_API_LINKS.GET_ALL,
				...(evaluationFormData?._id ? [EVALUATION_FORM_API_LINKS.GET_BY_ID(evaluationFormData._id)] : [])
			]
		});
		const messageKey = isEditMode ? 'evaluation_form_updated_successfully' : 'evaluation_form_created_successfully';
		showSuccessToast({message: t(messageKey)});

		if (!isEditMode) {
			redirectToPreviousRoute({defaultRoute: SETTINGS_EVALUATION_FORM_ROUTES.LIST});
		}
	};

	// Handles form submission for both create and update operations.
	const onSubmit = async (data: FieldValues) => {
		// Step 1: Run custom validations
		const isValid = validate(data as IEvaluationForm);
		if (!isValid) return;

		setIsSubmitting(true);
		try {
			await submitEvaluationForm(data as IEvaluationForm);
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
		removeCategory,
		moveCategoryUp,
		moveCategoryDown
	};
};
