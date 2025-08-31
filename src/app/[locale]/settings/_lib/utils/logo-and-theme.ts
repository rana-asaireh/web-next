import {
	INPUT_TYPE,
	FILE_INPUT_TYPE,
	FILE_UPLOAD_CATEGORY
} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {MIME_TYPES} from '@mantine/dropzone';
import {THEME_SETTINGS_ROUTES} from '../constants/constants';
import {IThemeTabsProps} from '../models/theme';
import {FILE_API_CONFIG} from '@/app/[locale]/(core-adapter)/_lib/constant/general';

export const getLogoAndThemeInputSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.FILE_UPLOAD,
			name: 'logo',
			label: t('theme_settings.logo'),
			description: t('theme_settings.upload_high_quality_photo'),
			accept: [MIME_TYPES.jpeg, MIME_TYPES.png],
			multiple: false,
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
			label: t('theme_settings.fav_icon'),
			description: t('theme_settings.upload_square_photo'),
			fileApiConfig: FILE_API_CONFIG,
			accept: [MIME_TYPES.jpeg, MIME_TYPES.png],
			fileInputType: FILE_INPUT_TYPE.DROPZONE,
			fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
			multiple: false,
			dropzoneProps: {
				maxSize: 5,
				deleteOnSubmit: true
			}
		}
	];
};

export const getThemeTabs = ({
	t
}: {
	t: ITranslateFunction;
}): IThemeTabsProps[] => {
	return [
		{
			value: 'logo-and-theme',
			label: t('theme_settings.logo_and_theme'),
			path: THEME_SETTINGS_ROUTES.LOGO_AND_THEME
		},
		{
			value: 'website-social-media',
			label: t('theme_settings.website_social_media'),
			path: THEME_SETTINGS_ROUTES.WEBSITE_SOCIAL_MEDIA
		}
	];
};
