export interface IUseLanguageTabs {
	languagesTabs: {value: string; label: string}[];
	selectedLanguage: string | undefined;
	isLoadingLanguages: boolean;
	handleLanguageChange: ({languageAbbr}: {languageAbbr: string}) => void;
}
