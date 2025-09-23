'use client';

import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {showSuccessToast, kbFetch} from '@bloovo/web-core/utils';
import {useError} from '@bloovo/web-core/hooks';
import {
	IUpdateBrandingThemePayload,
	IUseLogoAndTheme
} from '@settings/_lib/models/branding-theme';
import {THEME_API_URLS} from '../constants/api';
import {useWebsiteSettings} from './use-website-settings';

export const useLogoAndTheme = (): IUseLogoAndTheme => {
	const t = useTranslations();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [selectedLanguage, setSelectedLanguage] = useState<
		string | undefined
	>(undefined);
	const {setErrors, resetErrors} = useError();
	const {settings, reValidateWebsiteSettings} = useWebsiteSettings();

	const updateTheme = async ({data}: {data: IUpdateBrandingThemePayload}) => {
		setIsSubmitting(true);
		resetErrors();
		try {
			await kbFetch(THEME_API_URLS.UPDATE_THEME, {
				method: 'PUT',
				payload: data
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

	const handleLanguageChange = ({languageAbbr}: {languageAbbr: string}) => {
		setSelectedLanguage(languageAbbr);
	};

	return {
		settings,
		isSubmitting,
		selectedLanguage,
		updateTheme,
		handleLanguageChange
	};
};
