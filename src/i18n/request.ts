import {getRequestConfig} from 'next-intl/server';
import {getRouting} from '@/i18n/routing';
import {
	getMessagesTranslationFromAPI,
	getMessagesTranslationFromFilesBasedOnLocale
} from '@/i18n/utils/i18n';
import {getServerBaseUrl} from '@core-adapter/_lib/utils/metadata';

export default getRequestConfig(async ({requestLocale}) => {
	let locale = await requestLocale;
	const routing = await getRouting();

	// Validate that the incoming `locale` parameter is valid
	if (!locale || !routing.locales.includes(locale as 'en' | 'ar')) {
		locale = routing.defaultLocale;
	}

	const serverUrl = await getServerBaseUrl();
	const isLocalDev = serverUrl.includes('localhost');

	const messagesFromDictionaryApi = await getMessagesTranslationFromAPI({
		locale
	});
	const messagesFromFiles =
		await getMessagesTranslationFromFilesBasedOnLocale({locale});

	// TODO::to revise this file
	const messages = isLocalDev
		? messagesFromFiles
		: {...messagesFromFiles, ...messagesFromDictionaryApi};

	return {
		locale,
		/* Put all the translation file you would want to include in your app.
		for more info you can check https://next-intl-docs.vercel.app/docs/usage/configuration#messages-split-files
		*/
		messages
	};
});
