import {LANGUAGES} from '@bloovo/web-core/constants';
import {useLocaleSwitch} from '@bloovo/web-core/hooks';
import {MenuItem} from '@bloovo/web-core/ui';
import {useLocale, useTranslations} from 'next-intl';

/**
 * Custom hook to manage language selection.
 * @returns {Object} - Contains language list and current language.
 */

export const useLanguageSelector = (): {
	languageList: MenuItem[];
	currentLang: {name: string; abbreviation: string};
} => {
	const t = useTranslations('core');
	const locale = useLocale();
	const {switchLocale} = useLocaleSwitch();

	const languageList =
		Object.values(LANGUAGES)
			.filter((language) => language.abbreviation !== locale)
			.map((language) => ({
				onClick: () => switchLocale({locale: language.abbreviation}),
				label: t(language.name)
			})) || [];

	const currentLang = LANGUAGES?.[locale as keyof typeof LANGUAGES];

	return {
		languageList,
		currentLang
	};
};
