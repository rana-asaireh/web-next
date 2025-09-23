import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {UseFormReturn} from 'react-hook-form';
import {ILogoTheme, IWebsiteSettings} from './website-settings.interface';

export interface ILogoTranslations {
	[key: string]: string | undefined;
}

export interface ILogoAndThemeFormValues {
	favicon: string | null;
	primary_color: string;
	secondary_color: string;
	heading_color: string;
	text_color: string;
	logo: string;
}

export interface IUpdateBrandingThemePayload
	extends Omit<ILogoAndThemeFormValues, 'logo'> {
	logo: ILogoTheme | undefined;
}

export interface IUseLogoAndThemeFormProps {
	selectedLanguage?: string;
	onSubmit: ({data}: {data: IUpdateBrandingThemePayload}) => void;
}
export interface IUseLogoAndThemeForm {
	methods: UseFormReturn<ILogoAndThemeFormValues>;
	inputSchema: InputSchema[];
	isDefaultLanguage: boolean;
	defaultLanguage?: {abbreviation: string};
	t: ITranslateFunction;
	handleFormSubmit: ({data}: {data: ILogoAndThemeFormValues}) => void;
	shouldRenderFavicon: ({name}: {name: string}) => boolean;
}

export interface ILogoAndThemeFormProps extends IUseLogoAndThemeFormProps {
	isSubmitting?: boolean;
}

export interface IUseLogoAndTheme {
	settings: IWebsiteSettings | undefined;
	isSubmitting: boolean;
	selectedLanguage: string | undefined;
	updateTheme: ({data}: {data: IUpdateBrandingThemePayload}) => Promise<void>;
	handleLanguageChange: ({languageAbbr}: {languageAbbr: string}) => void;
}

export interface IBrandingThemeColorBoxProps {
	title: string;
	description: string;
	value?: string;
	handleColorChange?: ({name, color}: {name: string; color: string}) => void;
	name: string;
}

export interface IUseBrandingThemeColorBox {
	value: string;
	popoverOpened: boolean;
	setPopoverOpened: (opened: boolean) => void;
	toggleColorPicker: () => void;
	onColorChange: (color: string) => void;
}

export interface IThemeTabsProps {
	value: string;
	label: string;
	path: string;
}
