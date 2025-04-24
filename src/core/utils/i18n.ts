import {DICTIONARY_LINKS} from '@settings/_lib/constants/api';
import {jbFetch} from './http/jb-fetch';
import {AbstractIntlMessages} from 'next-intl';
import {ITranslation} from '@/core/models/api-response.interface';

/**
 * Fetches and merges translation messages from translations file
 *
 * This function imports multiple translation files using `Promise.all()`and merges them into a single object, and returns the combined translations.
 *
 * @param {Object} params - Function parameters.
 * @param {string} locale - The locale code ('en', 'ar').
 * @returns {Promise<AbstractIntlMessages>} A promise resolving to merged translation messages.
 */
export const getMessagesTranslationFromFilesBasedOnLocale = async ({
	locale
}: {
	locale: string;
}): Promise<AbstractIntlMessages> => {
	const [
		usersTranslation,
		authTranslation,
		errorsTranslation,
		jobsTranslation,
		searchTranslation,
		coreTranslation,
		settingsTranslation,
		dashboardTranslation,
		publicTranslation
	] = await Promise.all([
		import(`@users/_lib/translations/${locale}.json`),
		import(`@auth/_lib/translations/${locale}.json`),
		import(`@errors/_lib/translations/${locale}.json`),
		import(`@jobs/_lib/translations/${locale}.json`),
		import(`@search/_lib/translations/${locale}.json`),
		import(`@core/translations/${locale}.json`),
		import(`@settings/_lib/translations/${locale}.json`),
		import(`@dashboard/_lib/translations/${locale}.json`),
		import(`@public-module/_lib/translations/${locale}.json`)
	]);
	const messages = {
		...usersTranslation.default,
		...authTranslation.default,
		...errorsTranslation.default,
		...jobsTranslation.default,
		...coreTranslation.default,
		...searchTranslation.default,
		...settingsTranslation.default,
		...dashboardTranslation.default,
		...publicTranslation.default
	};

	return messages;
};

//this function to get all categories in file translation (used in sync translation API)
export const getCategoriesTranslation = async (): Promise<
	{key: string; translations: ITranslation}[]
> => {
	const categories = await import(
		`@core/translations/dictionary-categories.json`
	);

	return categories.categories;
};

export const getMessagesTranslationFromAPI = async ({
	locale
}: {
	locale: string;
}): Promise<AbstractIntlMessages> => {
	try {
		//added lang, because its server side api call and if i use the locale from cookie will return undefined
		return await jbFetch<AbstractIntlMessages>(
			`${DICTIONARY_LINKS.GET_TRANSLATION_BY_LANG}?lang=${locale}`
		);
	} catch {
		//return empty object to avoid error on the file translation
		return {};
	}
};
