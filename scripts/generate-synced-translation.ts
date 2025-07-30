import {LANGUAGES} from '@core-adapter/_lib/constant/general';
import {
	getCategoriesTranslation,
	getMessagesTranslationFromFilesBasedOnLocale
} from '@/i18n/utils/i18n';
import fs from 'fs';
import path from 'path';

//generates a JSON file in the root of project, containing all translation file to use it to synced translation in the system.
(async () => {
	try {
		// Fetch category translations
		const categories = await getCategoriesTranslation();

		// Fetch JSON translation files for different languages
		const arTranslation =
			await getMessagesTranslationFromFilesBasedOnLocale({
				locale: LANGUAGES.ar.abbreviation
			});

		const enTranslation =
			await getMessagesTranslationFromFilesBasedOnLocale({
				locale: LANGUAGES.en.abbreviation
			});

		// Structure the combined translation payload
		const body = {
			categories,
			translations: {
				EN: enTranslation,
				AR: arTranslation
			}
		};
		// To combines the root path with the filename: /jobbit-web/translations-payload.json and ensure the file is created at the root of your project
		const outputPath = path.join(
			process.cwd(),
			'synced-translations-payload.json'
		);

		//If the file doesn’t exist, it creates it. If it does, it overwrites it.
		fs.writeFileSync(outputPath, JSON.stringify(body, null, 2), 'utf-8');

		// eslint-disable-next-line no-console
		console.log('✅ Translations generated at:', outputPath);
	} catch (error) {
		// eslint-disable-next-line no-console
		console.error('❌ Failed to generate translations:', error);
		process.exit(1);
	}
})();
