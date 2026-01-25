import {Errors, ITranslation} from '@bloovo/web-core/models';

export interface ILanguage {
	_id: string;
	name: string;
	native_name: string;
	abbreviation: string;
	is_default: boolean;
	translations: ITranslation;
}

export interface IUseLanguages {
	languages: ILanguage[];
	defaultLanguage: ILanguage | undefined;
	isLoading: boolean;
	error: Errors | null;
}
