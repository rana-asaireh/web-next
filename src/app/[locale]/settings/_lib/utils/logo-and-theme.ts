import {
	INPUT_TYPE,
	FILE_INPUT_TYPE,
	FILE_UPLOAD_CATEGORY
} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {THEME_SETTINGS_ROUTES} from '../constants/constants';
import {IThemeTabsProps} from '../models/branding-theme';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {IMAGE_MIME_TYPES} from '@core-adapter/_lib/constant/general';

export const getLogoAndThemeInputSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.FILE_UPLOAD,
			name: 'logo',
			label: t('branding_theme_settings.logo'),
			description: t('branding_theme_settings.upload_high_quality_photo'),
			accept: IMAGE_MIME_TYPES,
			fileApiConfig: FILE_API_CONFIG,
			fileInputType: FILE_INPUT_TYPE.DROPZONE,
			fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
			dropzoneProps: {
				maxSize: 5,
				deleteOnSubmit: true
			}
		},
		{
			inputType: INPUT_TYPE.FILE_UPLOAD,
			name: 'favicon',
			label: t('branding_theme_settings.fav_icon'),
			description: t('branding_theme_settings.upload_square_photo'),
			fileApiConfig: FILE_API_CONFIG,
			accept: IMAGE_MIME_TYPES,
			fileInputType: FILE_INPUT_TYPE.DROPZONE,
			fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
			dropzoneProps: {
				maxSize: 5,
				deleteOnSubmit: true
			}
		}
	];
};

export const getBrandingAndThemeTabs = ({
	t
}: {
	t: ITranslateFunction;
}): IThemeTabsProps[] => {
	return [
		{
			value: 'logo-and-theme',
			label: t('branding_theme_settings.logo_and_theme'),
			path: THEME_SETTINGS_ROUTES.LOGO_AND_THEME
		},
		{
			value: 'website-social-media',
			label: t('branding_theme_settings.website_social_media'),
			path: THEME_SETTINGS_ROUTES.WEBSITE_SOCIAL_MEDIA
		}
	];
};
