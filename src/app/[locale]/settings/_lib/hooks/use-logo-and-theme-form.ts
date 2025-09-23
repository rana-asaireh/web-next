import {useCallback, useEffect, useMemo, useState} from 'react';
import {useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getLogoAndThemeInputSchema} from '@settings/_lib/utils/logo-and-theme';
import {
	ILogoAndThemeFormValues,
	IUseLogoAndThemeFormProps,
	IUseLogoAndThemeForm
} from '@settings/_lib/models/branding-theme';
import {useLanguages} from './use-languages';
import {ILogoTheme} from '../models/website-settings.interface';
import {useWebsiteSettings} from './use-website-settings';

export const useLogoAndThemeForm = ({
	selectedLanguage,
	onSubmit
}: IUseLogoAndThemeFormProps): IUseLogoAndThemeForm => {
	const {settings: websiteSettings} = useWebsiteSettings();
	const t = useTranslations();
	const {defaultLanguage} = useLanguages();
	const [formLogo, setFormLogo] = useState<
		Record<string, string> | undefined
	>({});

	const isDefaultLanguage = useMemo(
		() => selectedLanguage === defaultLanguage?.abbreviation,
		[selectedLanguage, defaultLanguage]
	);

	const shouldRenderFavicon = useCallback(
		({name}: {name: string}): boolean => {
			return name === 'favicon' && !isDefaultLanguage;
		},
		[isDefaultLanguage]
	);

	const getInitialFormValues = useCallback((): ILogoAndThemeFormValues => {
		if (!websiteSettings) return {} as ILogoAndThemeFormValues;
		const {
			favicon,
			logo,
			primary_color,
			secondary_color,
			text_color,
			heading_color
		} = websiteSettings;

		return {
			favicon,
			logo: logo?.translations?.[selectedLanguage || ''],
			primary_color,
			secondary_color,
			text_color,
			heading_color
		};
	}, [websiteSettings, selectedLanguage]);

	const inputSchema = useMemo(() => getLogoAndThemeInputSchema({t}), [t]);
	const methods = useZodForm<ILogoAndThemeFormValues>({
		inputSchema,
		defaultValues: getInitialFormValues()
	});
	const logo = methods.watch('logo');

	// On initial load or when backend logo translations change, set formLogo state
	useEffect(() => {
		const logoTranslations = websiteSettings?.logo?.translations;
		if (logoTranslations) {
			setFormLogo({...logoTranslations});
		}
	}, [websiteSettings]);

	// Only update the logo field when selectedLanguage changes, preserving other form values
	useEffect(() => {
		if (!selectedLanguage) return;

		const logoValue =
			formLogo?.[selectedLanguage] ??
			websiteSettings?.logo?.translations?.[selectedLanguage] ??
			'';

		methods.setValue('logo', logoValue);
		methods.clearErrors('logo'); // Clear logo error when switching tabs
	}, [selectedLanguage, formLogo, websiteSettings]);

	useEffect(() => {
		if (!selectedLanguage) return;

		setFormLogo((prevLogo) => {
			const currentLogo = prevLogo?.[selectedLanguage];
			const updatedLogo = logo ?? '';

			return currentLogo === updatedLogo
				? prevLogo
				: {...prevLogo, [selectedLanguage]: updatedLogo};
		});
	}, [logo]);

	const prepareLogoData = (
		formLogo: Record<string, string>
	): ILogoTheme | undefined => {
		const logoObject = {...websiteSettings?.logo} as ILogoTheme;
		if (logoObject) {
			// Use all values from formLogo for translations
			if (formLogo) {
				logoObject.translations = {
					...logoObject.translations,
					...formLogo
				};
			}
			// Optionally, set the default logo for the default language
			if (
				isDefaultLanguage &&
				selectedLanguage &&
				formLogo?.[selectedLanguage]
			) {
				logoObject.logo = formLogo[selectedLanguage];
			}

			return logoObject;
		}

		return;
	};

	const setDefaultLanguageLogoError = () => {
		const lang = defaultLanguage?.abbreviation;
		if (!lang) return false;
		const logoValue = formLogo?.[lang];
		if (!logoValue || logoValue === '') {
			methods.setError('logo', {
				type: 'manual',
				message: t('branding_theme_settings.you_should_upload')
			});

			return true;
		}

		return false;
	};

	const handleFormSubmit = ({data}: {data: ILogoAndThemeFormValues}) => {
		const logo = prepareLogoData({...formLogo});
		const hasError = setDefaultLanguageLogoError();
		if (hasError) {
			return;
		}
		const payload = {...data, logo};
		onSubmit({data: payload});
	};

	return {
		methods,
		inputSchema,
		isDefaultLanguage,
		defaultLanguage,
		t,
		handleFormSubmit,
		shouldRenderFavicon
	};
};
