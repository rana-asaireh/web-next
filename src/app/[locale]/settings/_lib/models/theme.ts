import {
	ILogoTheme,
	IWebsiteSettings
} from '@/app/[locale]/(core-adapter)/_lib/model/website-settings';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {UseFormReturn} from 'react-hook-form';

export interface ILogoTranslations {
	[key: string]: string | undefined;
}

export interface ILogoData {
	logo?: string;
	translations: ILogoTranslations;
}

export interface ILogoAndThemeFormValues {
	favicon: string | null;
	primary_color: string;
	secondary_color: string;
	heading_color: string;
	text_color: string;
	logo: string;
}

export interface IUpdateThemePayload
	extends Omit<ILogoAndThemeFormValues, 'logo'> {
	logo: ILogoTheme | undefined;
}

export interface IUseLogoAndThemeFormProps {
	websiteSettings?: IWebsiteSettings;
	selectedLanguage?: string;
}
export interface IUseLogoAndThemeForm {
	methods: UseFormReturn<ILogoAndThemeFormValues>;
	inputSchema: InputSchema[];
	isDefaultLanguage: boolean;
	t: ITranslateFunction;
	prepareLogoData: () => ILogoTheme | undefined;
	setDefaultLanguageLogoError: () => boolean;
	defaultLanguage?: {abbreviation: string};
}

export interface ILogoAndThemeFormProps {
	websiteSettings?: IWebsiteSettings;
	isSubmitting?: boolean;
	canUpdate?: boolean;
	selectedLanguage?: string;
	onSubmit: ({data}: {data: IUpdateThemePayload}) => void;
}

export interface IUseLogoAndTheme {
	settings: IWebsiteSettings | undefined;
	isSubmitting: boolean;
	selectedLanguage: string | undefined;
	updateTheme: ({data}: {data: IUpdateThemePayload}) => Promise<void>;
	handleLanguageChange: ({languageAbbr}: {languageAbbr: string}) => void;
}

export interface IThemeColorBoxProps {
	title: string;
	description: string;
	value?: string;
	handleColorChange?: ({name, color}: {name: string; color: string}) => void;
	name: string;
}

export interface IUseThemeColorBox {
	value: string;
	popoverOpened: boolean;
	setPopoverOpened: (opened: boolean) => void;
	toggleColorPicker: () => void;
	onColorChange: (color: string) => void;
}

export interface IThemeTabsProps {
	value: string;
	label: string;
	href: string;
}

export interface IUseThemeSettingsTabs {
	themeTabs: IThemeTabsProps[];
	activeTab: string;
	handleTabChange: ({value}: {value: string}) => void;
}
