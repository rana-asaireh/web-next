'use client';

import {KbTabs} from '@bloovo/web-core/ui';
import {useLanguageTabs} from '@core-adapter/_lib/hooks/use-language-tabs';
import LanguagesTabsLoading from './language-tabs-loading';
import {ReactNode} from 'react';

const LanguagesTabs = ({
	onLanguageChange
}: {
	onLanguageChange: ({languageAbbr}: {languageAbbr: string}) => void;
}): ReactNode => {
	const {
		languagesTabs,
		selectedLanguage,
		isLoadingLanguages,
		handleLanguageChange
	} = useLanguageTabs({onLanguageChange});

	if (isLoadingLanguages) {
		return <LanguagesTabsLoading />;
	}

	return (
		<KbTabs
			items={languagesTabs}
			value={selectedLanguage || ''}
			onChange={({value}) => handleLanguageChange({languageAbbr: value})}
		/>
	);
};

export default LanguagesTabs;
