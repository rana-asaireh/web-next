'use client';

import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {showSuccessToast, kbFetch} from '@bloovo/web-core/utils';
import {useError} from '@bloovo/web-core/hooks';
import {
	IUpdateThemePayload,
	IUseLogoAndTheme
} from '@settings/_lib/models/theme';
import {useWebsiteSettings} from '@core-adapter/_lib/hooks/use-website-settings';
import {THEME_API_URLS} from '../constants/api';

export const useLogoAndTheme = (): IUseLogoAndTheme => {
	const t = useTranslations();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [selectedLanguage, setSelectedLanguage] = useState<
		string | undefined
	>(undefined);
	const {setErrors, resetErrors} = useError();

	const {settings, revalidateSettings} = useWebsiteSettings();

	const updateTheme = async ({data}: {data: IUpdateThemePayload}) => {
		setIsSubmitting(true);
		resetErrors();
		try {
			await kbFetch(THEME_API_URLS.UPDATE_THEME, {
				method: 'PUT',
				payload: data
			});
			// Revalidate the settings data after a successful update
			revalidateSettings();
			showSuccessToast({
				t,
				title: t('theme_settings.theme_updated_successfully'),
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
