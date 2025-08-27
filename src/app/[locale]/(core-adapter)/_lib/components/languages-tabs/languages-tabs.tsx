'use client';

import {useLanguageTabs} from '@core-adapter/_lib/hooks/use-language-tabs';
import LanguagesTabsLoading from './language-tabs-loading';
import {ReactNode} from 'react';
import KbTabs from '../kb-tabs/kb-tabs';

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
