import {getWebsiteSocialMediaSchema} from '../utils/website-social-media-schema';
import {useWebsiteSettings} from './use-website-settings';
import {useZodForm} from '@/app/[locale]/(core-adapter)/_lib/hooks/use-zod-form';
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

export const useWebsiteSocialMedia = (): IWebsiteSocialMedia => {
	const {settings, reValidateWebsiteSettings} = useWebsiteSettings();
	const t = useTranslations('branding_theme_settings');
	const {setErrors, resetErrors} = useError();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const inputSchema = getWebsiteSocialMediaSchema({t});
	const methods = useZodForm<IWebsiteSettings>({inputSchema});

	const local = useLocale() as LANGUAGES_ABBREVIATION;
	useEffect(() => {
		if (!settings) return;
		//TODO: will remove it when creatable select component is ready

		// const site_keywords =settings?.site_keywords?.map((item) => ({value: item, label: item}));
		// const data={...settings,site_keywords}

		prepareFormData(settings, local, '');
		methods.reset(settings);
		methods.clearErrors();
	}, [settings]);
	const onSubmit = async (data: IWebsiteSettings) => {
		setIsSubmitting(true);
		resetErrors();
		const {
			default_social_sharing_image,
			main_site_title,
			site_description,
			site_keywords
		} = data;
		const payload = {
			site_keywords,
			default_social_sharing_image,
			main_site_title,
			site_description
		};

		try {
			await kbFetch(THEME_API_URLS.UPDATE_WEBSITE_SOCIAL_MEDIA, {
				method: 'PUT',
				payload
			});
			reValidateWebsiteSettings();
			showSuccessToast({
				t,
				title: t('updated_successfully'),
				message: ''
			});
		} catch (error) {
			setErrors(error as Error);
		} finally {
			setIsSubmitting(false);
		}
	};

	return {
		methods,
		inputSchema,
		onSubmit,
		isSubmitting
	};
};
