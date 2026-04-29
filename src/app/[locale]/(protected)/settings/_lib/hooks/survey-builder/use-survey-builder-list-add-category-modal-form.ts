import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useMemo} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Path} from 'react-hook-form';
import {
	IAddCategoryFormValues,
	ISurveyCategory,
	IUseSurveyBuilderListAddCategoryModalFormReturn
} from '@settings/_lib/models/survey-builder.interface';
import {IKbModalSchema, ITranslations} from '@bloovo/web-core/ui';
import {getAddCategoryTranslatedInputSchema} from '@settings/_lib/utils/survey-builder-list.schema';
import {useLanguages} from '../use-languages';
import {getFieldTranslation} from '@bloovo/web-core/utils';

export const useSurveyBuilderListAddCategoryModalForm = ({
	onClose,
	onAddCategory,
	isModalOpen
}: {
	onClose: () => void;
	onAddCategory: (category: ISurveyCategory) => boolean;
	isModalOpen: boolean;
}): IUseSurveyBuilderListAddCategoryModalFormReturn => {
	const t = useTranslations('survey_builder');
	const locale = useLocale();
	const {languages, defaultLanguage, isLoading: isLoadingLanguages} = useLanguages({shouldHitApi: isModalOpen});
	const defaultLanguageAbbreviation = defaultLanguage?.abbreviation as keyof ITranslations | undefined;
	// Generate input schemas for each language
	const translationInputSchemas = useMemo(() => {
		return languages.map((language) => {
			const languageLabel = getFieldTranslation({
				field: language,
				locale
			});

			return getAddCategoryTranslatedInputSchema({
				t,
				languageAbbreviation: language.abbreviation,
				languageLabel,
				isDefault: language.is_default
			});
		});
	}, [languages]);

	const methods = useZodForm<IAddCategoryFormValues>({
		inputSchema: translationInputSchemas,
		mode: 'onSubmit'
	});

	const modalSchema: IKbModalSchema = {
		title: t('add_new_category'),
		disabled: isLoadingLanguages,
		closeIcon: true,
		submitLabel: t('add_new_category')
	};

	const buildCategory = ({name, translations}: {translations: ITranslations; name: string}): ISurveyCategory => {
		return {
			_id: name.toLowerCase(),
			name: name,
			translations
		};
	};

	// Handle form submission
	const onSubmit = (formValues: IAddCategoryFormValues) => {
		const categoryName = formValues?.translations?.[defaultLanguageAbbreviation || 'EN']?.name?.trim();
		if (!categoryName) {
			return;
		}

		// Build category object from form values
		const newCategory = buildCategory({...formValues, name: categoryName});
		const isSuccess = onAddCategory(newCategory);

		if (isSuccess) {
			onClose();
			methods.reset();
		} else {
			methods.setError(
				`translations.${defaultLanguageAbbreviation || 'EN'}.name` as Path<IAddCategoryFormValues>,
				{
					type: 'manual',
					message: t('category_already_exists', {
						name: categoryName
					})
				}
			);
		}
	};

	return {
		methods,
		inputSchemas: translationInputSchemas,
		isLoadingLanguages,
		modalSchema,
		onSubmit
	};
};
