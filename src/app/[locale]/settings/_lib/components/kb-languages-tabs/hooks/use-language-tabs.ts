'use client';

import {useEffect, useState, useMemo} from 'react';
import {useLanguages} from '@settings/_lib/hooks/use-languages';
import {IUseLanguageTabs} from '../models/language';
import {ILanguage} from '@settings/_lib/model/language';

export const useLanguageTabs = ({
	onLanguageChange
}: {
	onLanguageChange: ({languageAbbr}: {languageAbbr: string}) => void;
}): IUseLanguageTabs => {
	const {
		languages,
		defaultLanguage,
		isLoading: isLoadingLanguages
	} = useLanguages();

	const [selectedLanguage, setSelectedLanguage] = useState<
		string | undefined
	>(undefined);

	useEffect(() => {
		if (defaultLanguage && !selectedLanguage) {
			const languageAbbr = defaultLanguage.abbreviation;
			languageChanged({languageAbbr});
		}
	}, [defaultLanguage, selectedLanguage]);

	const languageChanged = ({languageAbbr}: {languageAbbr: string}) => {
		setSelectedLanguage(languageAbbr);
		onLanguageChange({languageAbbr});
	};

	const languagesTabs = useMemo(
		() =>
			languages.map(({abbreviation, name, native_name}: ILanguage) => ({
				value: abbreviation,
				label: native_name || name
			})),
		[languages]
	);

	const handleLanguageChange = ({languageAbbr}: {languageAbbr: string}) => {
		languageChanged({languageAbbr});
	};

	return {
		languagesTabs,
		selectedLanguage,
		isLoadingLanguages,
		handleLanguageChange
	};
};
