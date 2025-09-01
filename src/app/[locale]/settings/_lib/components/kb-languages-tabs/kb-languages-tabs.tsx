'use client';

import {useLanguageTabs} from './hooks/use-language-tabs';
import {ReactNode} from 'react';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import KbLanguagesTabsLoading from './kb-language-tabs-loading';

const KbLanguagesTabs = ({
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
		return <KbLanguagesTabsLoading />;
	}

	return (
		<KbTabs
			tabs={languagesTabs}
			activeTab={selectedLanguage || ''}
			onTabChange={(value) => handleLanguageChange({languageAbbr: value})}
		/>
	);
};

export default KbLanguagesTabs;
