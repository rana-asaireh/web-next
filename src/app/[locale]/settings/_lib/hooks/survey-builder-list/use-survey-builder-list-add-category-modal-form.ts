import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {Path} from 'react-hook-form';
import {
	IAddCategoryFormValues,
	ISurveyCategory,
	IUseSurveyBuilderListAddCategoryModalFormReturn
} from '@settings/_lib/models/survey-builder-list.interface';
import {IKbModalSchema, ITranslations} from '@bloovo/web-core/ui';
import {useCategoryTranslationForm} from './use-category-translation-form';

export const useSurveyBuilderListAddCategoryModalForm = ({
	onClose,
	onAddCategory
}: {
	onClose: () => void;
	onAddCategory: (category: ISurveyCategory) => boolean;
}): IUseSurveyBuilderListAddCategoryModalFormReturn => {
	const t = useTranslations('survey_builder_list');
	const [isSubmitting, setIsSubmitting] = useState(false);

	// Initialize form with Zod validation
	const formMethods = useZodForm<IAddCategoryFormValues>({
		inputSchema: [],
		mode: 'onSubmit'
	});

	// Handle translation schemas and default language syncing
	const {
		translationInputSchemas,
		isLoadingLanguages,
		defaultLanguageAbbreviation
	} = useCategoryTranslationForm({formMethods});

	// Modal configuration
	const modalSchema: IKbModalSchema = {
		title: t('add_new_category'),
		disabled: isSubmitting || isLoadingLanguages,
		closeIcon: true,
		submitLabel: t('add_new_category')
	};

	const buildCategory = (formValues: {
		name?: string;
		translations: ITranslations;
	}): ISurveyCategory => {
		const categoryName = formValues.name?.trim() || '';

		return {
			_id: categoryName.toLowerCase(),
			name: categoryName,
			translations: formValues.translations
		};
	};

	// Handle form submission
	const onSubmit = (formValues: IAddCategoryFormValues) => {
		setIsSubmitting(true);
		try {
			const categoryName = formValues.name?.trim() || '';
			if (!categoryName) {
				return;
			}

			// Build category object from form values
			const newCategory = buildCategory(formValues);
			const isSuccess = onAddCategory(newCategory);

			if (isSuccess) {
				onClose();
				formMethods.reset();
			} else {
				// Set error on the default language field
				const defaultLanguageFieldName = defaultLanguageAbbreviation
					? `translations.${defaultLanguageAbbreviation}.name`
					: 'name';

				formMethods.setError(
					defaultLanguageFieldName as Path<IAddCategoryFormValues>,
					{
						type: 'manual',
						message: t('category_already_exists', {
							name: categoryName
						})
					}
				);
			}
		} finally {
			setIsSubmitting(false);
		}
	};

	return {
		methods: formMethods,
		inputSchemas: translationInputSchemas,
		isSubmitting,
		isLoadingLanguages,
		modalSchema,
		onSubmit
	};
};
