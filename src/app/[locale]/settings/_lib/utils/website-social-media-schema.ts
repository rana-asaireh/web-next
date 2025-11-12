import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {
	FILE_INPUT_TYPE,
	FILE_UPLOAD_CATEGORY,
	INPUT_TYPE
} from '@bloovo/web-core/constants';
import {IMAGE_MIME_TYPES} from '@core-adapter/_lib/constant/general';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {stringArrayToKbOptions} from '@bloovo/web-core/utils';

export const getWebsiteSocialMediaSchema = ({
	t,
	siteKeywordsOptions
}: {
	t: ITranslateFunction;
	siteKeywordsOptions?: string[];
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.FILE_UPLOAD,
			name: 'default_social_sharing_image',
			label: t('sharing_image'),
			accept: IMAGE_MIME_TYPES,
			fileApiConfig: FILE_API_CONFIG,
			fileInputType: FILE_INPUT_TYPE.DROPZONE,
			fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
			validations: [{rule: 'required'}],
			dropzoneProps: {
				maxSize: 5,
				deleteOnSubmit: true
			},
			columnsSpan: {base: 12, md: 6}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'main_site_title',
			label: t('main_site_title'),
			placeholder: t('enter'),
			validations: [{rule: 'required'}],
			columnsSpan: {base: 12, md: 6}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'site_keywords',
			label: t('site_keywords'),
			placeholder: t('select'),
			searchable: true,
			multiselect: true,
			creatable: true,
			options: () => {
				return stringArrayToKbOptions({
					values: siteKeywordsOptions || []
				});
			},
			columnsSpan: {base: 12, md: 6},
			validations: [{rule: 'required'}]
		},
		{
			name: 'site_description',
			label: t('site_description'),
			inputType: INPUT_TYPE.TEXT_AREA,
			placeholder: t('enter'),
			minRows: 5,

			validations: [{rule: 'required'}],
			resize: 'vertical',
			columnsSpan: 12
		}
	];
};
