import {useEffect, useMemo} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {useDebouncedCallback} from '@mantine/hooks';
import {DEBOUNCE_TIME_VALUE} from '@bloovo/web-core/constants';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useLanguages} from '@settings/_lib/hooks/use-languages';
import {getAddCategoryTranslatedInputSchema} from '@settings/_lib/utils/survey-builder-list.schema';
import {
	IUseCategoryTranslationFormParams,
	IUseCategoryTranslationFormReturn
} from '@settings/_lib/models/survey-builder-list.interface';

/**
 * Custom hook that manages category translation form logic.
 * Handles:
 * - Fetching system languages
 * - Generating input schemas for each language
 * - Auto-syncing default language input to main name field
 */
export const useCategoryTranslationForm = ({
	formMethods
}: IUseCategoryTranslationFormParams): IUseCategoryTranslationFormReturn => {
	const locale = useLocale();
	const t = useTranslations('survey_builder_list');
	const {
		languages,
		defaultLanguage,
		isLoading: isLoadingLanguages
	} = useLanguages();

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
	}, [languages, locale, t]);

	// Get default language field name for watching
	const defaultLanguageFieldName = defaultLanguage
		? `translations.${defaultLanguage.abbreviation}.name`
		: '';

	// Debounced setter for name field
	const setNameFieldValue = useDebouncedCallback((value: string) => {
		formMethods.setValue('name', value);
	}, DEBOUNCE_TIME_VALUE);

	// Watch default language field and sync to main name field
	useEffect(() => {
		if (!defaultLanguageFieldName || !defaultLanguage) return;

		const subscription = formMethods.watch((formValues, {name}) => {
			if (name === defaultLanguageFieldName) {
				const translations = formValues?.translations as
					| Record<string, {name?: string}>
					| undefined;
				const defaultLanguageValue =
					translations?.[defaultLanguage.abbreviation]?.name || '';
				setNameFieldValue(defaultLanguageValue);
			}
		});

		return () => subscription.unsubscribe();
	}, [
		defaultLanguageFieldName,
		defaultLanguage,
		formMethods,
		setNameFieldValue
	]);

	return {
		translationInputSchemas,
		isLoadingLanguages,
		defaultLanguageAbbreviation: defaultLanguage?.abbreviation || null
	};
};
