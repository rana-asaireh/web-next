import {Errors} from '@bloovo/web-core/models';

export interface ILanguage {
	_id: string;
	name: string;
	native_name: string;
	abbreviation: string;
	is_default: boolean;
}

export interface IUseLanguages {
	languages: ILanguage[];
	defaultLanguage: ILanguage | undefined;
	isLoading: boolean;
	error: Errors | null;
}

export interface IUseLanguageTabs {
	languagesTabs: {value: string; label: string}[];
	selectedLanguage: string | undefined;
	isLoadingLanguages: boolean;
	handleLanguageChange: ({languageAbbr}: {languageAbbr: string}) => void;
}
