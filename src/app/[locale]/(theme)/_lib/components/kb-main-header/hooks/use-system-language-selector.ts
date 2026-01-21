import {LANGUAGES} from '@bloovo/web-core/constants';
import {useLocaleSwitch} from '@bloovo/web-core/hooks';
import {useLocale} from 'next-intl';
import {ISystemLanguage} from '@theme/_lib/model/langauge.interface';
import {setLocalStorage} from '@bloovo/web-core/utils';

/**
 * Custom hook to manage system language toggling (Arabic/English).
 *
 * @returns An object containing the current language, the next (toggle) language, and a toggle handler.
 * @returns {currentLang} - The currently selected language.
 * @returns {targetLang} - The language that will be switched to on toggle.
 * @returns {onToggleLanguage} - Handler to switch to the toggle language.
 */

export const useSystemLanguageSelector = (): {
	currentLang: ISystemLanguage;
	targetLang: ISystemLanguage;
	onToggleLanguage: () => void;
} => {
	const locale = useLocale();
	const {switchLocale} = useLocaleSwitch();

	const changeLanguage = ({locale}: {locale: string}) => {
		setLocalStorage({
			name: 'language',
			value: locale,
			withStringify: false
		});
		switchLocale({locale});
	};

	const currentLang = LANGUAGES?.[locale as keyof typeof LANGUAGES] ?? LANGUAGES.en;
	const targetLocale = locale === LANGUAGES.ar.abbreviation ? LANGUAGES.en.abbreviation : LANGUAGES.ar.abbreviation;
	const targetLang = LANGUAGES?.[targetLocale as keyof typeof LANGUAGES];

	const onToggleLanguage = () => {
		changeLanguage({locale: targetLocale});
	};

	return {
		currentLang,
		targetLang,
		onToggleLanguage
	};
};
