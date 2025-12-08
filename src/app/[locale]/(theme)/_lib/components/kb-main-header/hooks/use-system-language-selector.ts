import {LANGUAGES} from '@bloovo/web-core/constants';
import {useLocaleSwitch} from '@bloovo/web-core/hooks';
import {MenuItem} from '@bloovo/web-core/ui';
import {useLocale, useTranslations} from 'next-intl';
import {ISystemLanguage} from '@theme/_lib/model/langauge.interface';
import {setLocalStorage} from '@bloovo/web-core/utils';
import {broadcast} from '@core-adapter/_lib/utils/broadcast';

/**
 * Custom hook to manage language selection.
 * @returns An object containing the list of languages and the current language.
 * @returns {languageList} - The list of available languages.
 * @returns {currentLang} - The currently selected language.
 */

export const useSystemLanguageSelector = (): {
	languageList: MenuItem[];
	currentLang: ISystemLanguage;
} => {
	const t = useTranslations('core');
	const locale = useLocale();
	const {switchLocale} = useLocaleSwitch();

	const changeLanguage = ({locale}: {locale: string}) => {
		setLocalStorage({
			name: 'language',
			value: locale,
			withStringify: false
		});
		switchLocale({locale});
		broadcast('locale-change', {newLocale: locale});
	};

	const languageList = Object.values(LANGUAGES)
		.filter(({abbreviation}) => abbreviation !== locale)
		.map(({abbreviation, name}) => ({
			onClick: () => {
				changeLanguage({locale: abbreviation});
			},
			label: t(name)
		}));

	const currentLang = LANGUAGES?.[locale as keyof typeof LANGUAGES];

	return {
		languageList,
		currentLang
	};
};
