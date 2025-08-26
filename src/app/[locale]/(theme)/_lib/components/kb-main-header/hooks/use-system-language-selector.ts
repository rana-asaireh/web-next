import {LANGUAGES} from '@bloovo/web-core/constants';
import {useLocaleSwitch} from '@bloovo/web-core/hooks';
import {MenuItem} from '@bloovo/web-core/ui';
import {useLocale, useTranslations} from 'next-intl';
import {ISystemLanguage} from '@theme/_lib/model/langauge.interface';

/**
 * Custom hook to manage language selection.
 * @returns {Object} - Contains language list and current language.
 */

export const useSystemLanguageSelector = (): {
	languageList: MenuItem[];
	currentLang: ISystemLanguage;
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
