import {useWebsiteSettings} from './use-website-settings';
import {useLocale, useTranslations} from 'next-intl';
import {useEffect, useState} from 'react';
import {
	kbFetch,
	prepareFormData,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {THEME_API_URLS} from '@settings/_lib/constants/api';
import {useError} from '@bloovo/web-core/hooks';
import {IWebsiteSocialMedia} from '@settings/_lib/models/branding-theme.interface';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getWebsiteSocialMediaSchema} from '@settings/_lib/utils/website-social-media-schema';
import {useRouter} from 'next/navigation';

export const useWebsiteSocialMedia = (): IWebsiteSocialMedia => {
	const {settings, reValidateWebsiteSettings} = useWebsiteSettings();
	const {site_keywords: siteKeywordsOptions} = settings || {};
	const t = useTranslations('branding_theme_settings');
	const {setErrors, resetErrors} = useError();
	const router = useRouter();

	const [isSubmitting, setIsSubmitting] = useState(false);
	const websiteSocialMediaSchema = getWebsiteSocialMediaSchema({
		t,
		siteKeywordsOptions
	});
	const methods = useZodForm<IWebsiteSettings>({
		inputSchema: websiteSocialMediaSchema
	});

	const local = useLocale() as LANGUAGES_ABBREVIATION;
	useEffect(() => {
		if (!settings) return;
		const {
			default_social_sharing_image,
			main_site_title,
			site_description,
			site_keywords
		} = settings;
		const settingsData = {
			default_social_sharing_image,
			main_site_title,
			site_description,
			site_keywords
		};
		prepareFormData(settingsData, local, '');
		methods.reset(settingsData);
		methods.clearErrors();
	}, [settings]);
	const onSubmit = async (data: IWebsiteSettings) => {
		setIsSubmitting(true);
		resetErrors();

		try {
			await kbFetch(THEME_API_URLS.UPDATE_WEBSITE_SOCIAL_MEDIA, {
				method: 'PUT',
				payload: data
			});
			reValidateWebsiteSettings();
			showSuccessToast({
				t,
				title: t('updated_successfully'),
				message: ''
			});
			router.refresh();
		} catch (error) {
			setErrors(error as Error);
		} finally {
			setIsSubmitting(false);
		}
	};

	return {
		methods,
		websiteSocialMediaSchema,
		onSubmit,
		isSubmitting
	};
};
