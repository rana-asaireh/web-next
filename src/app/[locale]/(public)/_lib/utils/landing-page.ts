import {ITranslateFunction} from '@/core/models/translation.interface';

export const replacePlaceholdersWithTranslations = ({
	stringData,
	t
}: {
	stringData: string;
	t: ITranslateFunction;
}): string => {
	// Use a regular expression to find all occurrences of {t('...')}
	return stringData?.replace(/\{t\('(.+?)'\)\}/g, (match, key) => {
		// Replace each placeholder with the corresponding translation
		return t(key) || match; // If translation not found, return the original match
	});
};
