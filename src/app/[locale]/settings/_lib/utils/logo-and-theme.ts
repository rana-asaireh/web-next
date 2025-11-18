import {
	INPUT_TYPE,
	FILE_INPUT_TYPE,
	FILE_UPLOAD_CATEGORY
} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IBrandingThemeTabsProps} from '../models/branding-theme.interface';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {IMAGE_MIME_TYPES} from '@core-adapter/_lib/constant/general';
import {THEME_SETTINGS_ROUTES} from '../constants/routes.constants';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

export const getLogoAndThemeInputEnSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.FILE_UPLOAD,
			name: 'logo.translations.EN',
			label: t('branding_theme_settings.logo'),
			description: t('branding_theme_settings.upload_high_quality_photo'),
			accept: IMAGE_MIME_TYPES,
			fileApiConfig: FILE_API_CONFIG,
			fileInputType: FILE_INPUT_TYPE.DROPZONE,
			fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
			columnsSpan: {base: 12, md: 6},
			validations: [
				{
					rule: 'required'
				}
			],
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
			columnsSpan: {base: 12, md: 6},
			dropzoneProps: {
				maxSize: 5,
				deleteOnSubmit: true
			}
		}
	];
};

export const getLogoAndThemeInputOtherLanguagesSchema = ({
	t,
	lang
}: {
	t: ITranslateFunction;
	lang?: string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.FILE_UPLOAD,
			name: `logo.translations.${lang || ''}`,
			label: t('branding_theme_settings.logo'),
			description: t('branding_theme_settings.upload_high_quality_photo'),
			accept: IMAGE_MIME_TYPES,
			fileApiConfig: FILE_API_CONFIG,
			fileInputType: FILE_INPUT_TYPE.DROPZONE,
			fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
			columnsSpan: 12,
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
}): IBrandingThemeTabsProps[] => {
	return [
		{
			value: 'logo-and-theme',
			label: t('branding_theme_settings.logo_and_theme'),
			path: getRouteWithLocale({
				route: THEME_SETTINGS_ROUTES.LOGO_AND_THEME
			})
		},
		{
			value: 'website-social-media',
			label: t('branding_theme_settings.website_social_media'),
			path: getRouteWithLocale({
				route: THEME_SETTINGS_ROUTES.WEBSITE_SOCIAL_MEDIA
			})
		}
	];
};
