import React from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {useSystemLanguageSelector} from './hooks/use-system-language-selector';
import {getHeaderLanguageSelectorSchema} from '@theme/_lib/utils/header';
/**
 * Language selector component for authentication layout.
 * @returns JSX.Element
 */

export const HeaderLanguageSelector: React.FC = () => {
	const t = useTranslations('core');
	const {targetLang, changeLanguage} = useSystemLanguageSelector();

	return (
		<KbButton
			schema={getHeaderLanguageSelectorSchema({
				t,
				targetLang
			})}
			onClick={() => changeLanguage({locale: targetLang.abbreviation})}
		/>
	);
};
