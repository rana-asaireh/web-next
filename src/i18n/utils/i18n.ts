import {DICTIONARY_LINKS} from '@settings/_lib/constants/api';
import {AbstractIntlMessages} from 'next-intl';
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';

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
		publicTranslation,
		filesTranslation,
		foldersTranslation,
		graduatesTranslation,
		agencyTranslation,
		systemAdminTranslation,
		companyTranslations,
		careerFairEventsTranslation
	] = await Promise.all([
		import(`@users/_lib/translations/${locale}.json`),
		import(`@auth/_lib/translations/${locale}.json`),
		import(`@errors/_lib/translations/${locale}.json`),
		import(`@jobs/_lib/translations/${locale}.json`),
		import(`@search/_lib/translations/${locale}.json`),
		import(`@core-adapter/_lib/translations/${locale}.json`),
		import(`@settings/_lib/translations/${locale}.json`),
		import(`@dashboard/_lib/translations/${locale}.json`),
		import(`@public-module/_lib/translations/${locale}.json`),
		import(`@files/_lib/translations/${locale}.json`),
		import(`@folders/_lib/translations/${locale}.json`),
		import(`@graduates/_lib/translations/${locale}.json`),
		import(`@agency/_lib/translations/${locale}.json`),
		import(`@system-admin/_lib/translations/${locale}.json`),
		import(`@company/_lib/translations/${locale}.json`),
		import(`@career/_lib/translations/${locale}.json`)
	]);

	return {
		...usersTranslation.default,
		...authTranslation.default,
		...errorsTranslation.default,
		...jobsTranslation.default,
		...coreTranslation.default,
		...searchTranslation.default,
		...settingsTranslation.default,
		...dashboardTranslation.default,
		...publicTranslation.default,
		...filesTranslation.default,
		...foldersTranslation.default,
		...graduatesTranslation.default,
		...agencyTranslation.default,
		...systemAdminTranslation.default,
		...companyTranslations.default,
		...careerFairEventsTranslation.default
	};
};

//this function to get all categories in file translation (used in sync translation API)
export const getCategoriesTranslation = async (): Promise<
	{
		key: string;
		translations: {
			EN: {name: string};
			AR: {name: string};
		};
	}[]
> => {
	// SETUP:: This file is used to define the dictionary categories translation for the application when sync.
	const categories = await import(`@core-adapter/_lib/translations/dictionary-categories.json`);

	return categories.categories;
};

export const getMessagesTranslationFromAPI = async ({locale}: {locale: string}): Promise<AbstractIntlMessages> => {
	try {
		//added lang, because its server side api call and if i use the locale from cookie will return undefined
		return fetchServerApi<AbstractIntlMessages>({
			url: `${DICTIONARY_LINKS.GET_TRANSLATION_BY_LANG}?lang=${locale.toLocaleUpperCase()}`
		});
	} catch {
		//return empty object to avoid error on the file translation
		return {};
	}
};
