'use client';

import React from 'react';
import {useCallback, useEffect, useState} from 'react';
import {useTranslations} from 'next-intl';
import {showSuccessToast, kbFetch, showDangerToast} from '@bloovo/web-core/utils';
import {useError} from '@bloovo/web-core/hooks';
import {handleFormErrors} from '@bloovo/web-core/error';
import {IKbTab, ITranslatedEntity} from '@bloovo/web-core/ui';
import LogoAndThemeForm from '@settings/_lib/components/branding-theme-settings/logo-and-theme-form';
import {ILogoAndThemeFormValues, IUseLogoAndTheme} from '@settings/_lib/models/branding-theme.interface';
import {THEME_API_URLS} from '../constants/api';
import {useWebsiteSettings} from './use-website-settings';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getLogoAndThemeInputOtherLanguagesSchema, getLogoAndThemeInputEnSchema} from '../utils/logo-and-theme';
import {FieldErrors, FieldValues} from 'react-hook-form';
import {useLanguages} from '../hooks/use-languages';
import {ILanguage} from '@settings/_lib/models/language';
import {useRouter} from 'next/navigation';
import {useFileUpload} from '@bloovo/web-core/inputs';

export const useLogoAndTheme = (): IUseLogoAndTheme => {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const {isUploading, onFileUploadStart, onFileUploadEnd} = useFileUpload();
	const {setErrors, resetErrors, error} = useError();
	const {settings, isLoadingSettings, reValidateWebsiteSettings} = useWebsiteSettings();
	const router = useRouter();
	const {languages, defaultLanguage} = useLanguages();
	const t = useTranslations();
	const methods = useZodForm({
		inputSchema: [...getLogoAndThemeInputEnSchema({t}), ...getLogoAndThemeInputOtherLanguagesSchema({t})]
	});

	const getInitialFormValues = useCallback((): ILogoAndThemeFormValues => {
		if (!settings) return {} as ILogoAndThemeFormValues;
		const {favicon, logo, primary_color, secondary_color, text_color, heading_color} = settings;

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
		setIsSubmitting(true);
		const defaultLogo = data?.logo?.translations?.EN;
		const payload = {
			...data,
			logo: {...data.logo, logo: defaultLogo}
		};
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
			router.refresh();
		} catch (error) {
			setErrors(error as Error);
		} finally {
			setIsSubmitting(false);
		}
	};

	const onFormSubmitError = ({error}: {error: FieldErrors<FieldValues>}) => {
		const isDefaultLogoError = !!(error?.logo as ITranslatedEntity)?.translations?.EN;
		if (isDefaultLogoError) {
			showDangerToast({
				t,
				title: t('branding_theme_settings.logo_is_required'),
				message: ''
			});
			handleFormErrors(error);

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
					onFileUploadStart={onFileUploadStart}
					onFileUploadEnd={onFileUploadEnd}
				/>
			)
		}));
	};

	return {
		settings,
		isLoadingSettings,
		isSubmitting,
		isUploading,
		methods,
		languages,
		defaultLanguage,
		updateTheme,
		onFormSubmitError,
		getLanguageTabs,
		error
	};
};
