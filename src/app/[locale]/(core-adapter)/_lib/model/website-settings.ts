import {Errors} from '@bloovo/web-core/models';

export interface IDropdownListItem {
	_id: string;
	name: string;
	value?: string;
}

export interface ITranslationDropdownValue {
	[key: string]: string;
}

//TODO: Additional website settings can be added here when we start refactoring its features..
export interface IWebsiteSettings {
	_id: string;
	logo: ILogoTheme;
	primary_color: string;
	secondary_color: string;
	heading_color: string;
	text_color: string;
	favicon: string;
}

export interface ILogoTheme {
	logo: string;
	translations: ITranslationDropdownValue;
}

export interface IUseWebsiteSettings {
	settings: IWebsiteSettings | undefined;
	isLoadingSettings: boolean;
	settingsError: Errors | null;
	revalidateSettings: () => Promise<void>;
}
