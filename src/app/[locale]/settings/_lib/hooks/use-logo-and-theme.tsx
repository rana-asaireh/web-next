'use client';

import React from 'react';
import {useCallback, useEffect, useState} from 'react';
import {useTranslations} from 'next-intl';
import {
	showSuccessToast,
	kbFetch,
	showDangerToast
} from '@bloovo/web-core/utils';
import {useError} from '@bloovo/web-core/hooks';
import {IKbTab} from '@bloovo/web-core/ui';
import LogoAndThemeForm from '@settings/_lib/components/branding-theme-settings/logo-and-theme-form';
import {
	ILogoAndThemeFormValues,
	IUseLogoAndTheme
} from '@settings/_lib/models/branding-theme';
import {THEME_API_URLS} from '../constants/api';
import {useWebsiteSettings} from './use-website-settings';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	getLogoAndThemeInputOtherLanguagesSchema,
	getLogoAndThemeInputEnSchema
} from '../utils/logo-and-theme';
import {FieldValues} from 'react-hook-form';
import {useLanguages} from '../hooks/use-languages';
import {ILanguage} from '@settings/_lib/models/language';

export const useLogoAndTheme = (): IUseLogoAndTheme => {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const {setErrors, resetErrors} = useError();
	const {settings, reValidateWebsiteSettings} = useWebsiteSettings();
	const {languages, defaultLanguage} = useLanguages();
	const t = useTranslations();
	const methods = useZodForm({
		inputSchema: [
			...getLogoAndThemeInputEnSchema({t}),
			...getLogoAndThemeInputOtherLanguagesSchema({t})
		]
	});

	const getInitialFormValues = useCallback((): ILogoAndThemeFormValues => {
		if (!settings) return {} as ILogoAndThemeFormValues;
		const {
			favicon,
			logo,
			primary_color,
			secondary_color,
			text_color,
			heading_color
		} = settings;

		return {
			favicon,
			primary_color,
			secondary_color,
			text_color,
			heading_color,
			logo
		};
	}, [settings]);

	useEffect(() => {
		if (!settings) return;
		methods.reset(getInitialFormValues());
	}, [settings, methods, getInitialFormValues]);

	const updateTheme = async ({data}: {data: FieldValues}) => {
		const defaultLogo = data?.logo?.translations?.EN;
		if (!defaultLogo) {
			showDangerToast({
				t,
				title: t('branding_theme_settings.logo_is_required'),
				message: ''
			});

			return;
		}
		const payload = {
			...data,
			logo: {...data.logo, logo: data?.logo.translations?.EN}
		};
		setIsSubmitting(true);
		resetErrors();
		try {
			await kbFetch(THEME_API_URLS.UPDATE_THEME, {
				method: 'PUT',
				payload
			});
			// Revalidate the settings data after a successful update
			reValidateWebsiteSettings();
			showSuccessToast({
				t,
				title: t('branding_theme_settings.theme_updated_successfully'),
				message: ''
			});
		} catch (error) {
			setErrors(error as Error);
		} finally {
			setIsSubmitting(false);
		}
	};

	const onFormSubmitError = () => {
		const defaultLogo = methods.getValues('logo.translations.EN');
		if (!defaultLogo) {
			showDangerToast({
				t,
				title: t('branding_theme_settings.logo_is_required'),
				message: ''
			});

			return;
		}
	};

	const getLanguageTabs = (): IKbTab[] => {
		return languages.map((lang: ILanguage) => ({
			label: lang.native_name,
			value: lang.abbreviation,
			component: (
				<LogoAndThemeForm
					isDefaultLanguage={lang.is_default}
					inputSchema={
						lang.is_default
							? getLogoAndThemeInputEnSchema({
								t
							})
							: getLogoAndThemeInputOtherLanguagesSchema({
								t,
								lang: lang.abbreviation
							})
					}
				/>
			)
		}));
	};

	return {
		settings,
		isSubmitting,
		methods,
		languages,
		defaultLanguage,
		updateTheme,
		onFormSubmitError,
		getLanguageTabs
	};
};
