import {InputSchema, IKbTab} from '@bloovo/web-core/ui';
import {FieldErrors, FieldValues, UseFormReturn} from 'react-hook-form';
import {ILogoTheme, IWebsiteSettings} from './website-settings.interface';
import {ILanguage} from './language';
import {Errors} from '@bloovo/web-core/models';

export interface ILogoAndThemeFormValues {
	favicon: string | null;
	primary_color: string;
	secondary_color: string;
	heading_color: string;
	text_color: string;
	logo: ILogoTheme;
}
export interface ILogoAndThemeFormProps {
	inputSchema: InputSchema[];
	isDefaultLanguage?: boolean;
	onFileUploadStart?: ({key}: {key: string}) => void;
	onFileUploadEnd?: ({key}: {key: string}) => void;
}

export interface IUseLogoAndTheme {
	settings: IWebsiteSettings | undefined;
	isSubmitting: boolean;
	isUploading: boolean;
	methods: UseFormReturn<FieldValues>;
	languages: ILanguage[];
	defaultLanguage?: ILanguage;
	isLoadingSettings: boolean;
	updateTheme: ({data}: {data: FieldValues}) => Promise<void>;
	onFormSubmitError: ({error}: {error: FieldErrors<FieldValues>}) => void;
	getLanguageTabs: () => IKbTab[];
	error: Errors | null;
}

export interface IBrandingThemeColorBoxProps {
	title: string;
	description: string;
	value?: string;
	name: string;
	handleColorChange?: ({name, color}: {name: string; color: string}) => void;
}

export interface IUseBrandingThemeColorBox {
	value: string;
	popoverOpened: boolean;
	setPopoverOpened: (opened: boolean) => void;
	toggleColorPicker: () => void;
}

export interface IBrandingThemeTabsProps {
	value: string;
	label: string;
	path: string;
}

export interface IWebsiteSocialMedia {
	websiteSocialMediaSchema: InputSchema[];
	methods: UseFormReturn<IWebsiteSettings>;
	onSubmit: (data: IWebsiteSettings) => void;
	isSubmitting: boolean;
}
