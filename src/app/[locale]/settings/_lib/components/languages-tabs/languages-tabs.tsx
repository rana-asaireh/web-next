'use client';

import {useLanguageTabs} from './hooks/use-language-tabs';
import {ReactNode} from 'react';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import LanguagesTabsLoading from './language-tabs-loading';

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
			tabs={languagesTabs}
			activeTab={selectedLanguage || ''}
			onTabChange={(value) => handleLanguageChange({languageAbbr: value})}
		/>
	);
};

export default LanguagesTabs;
