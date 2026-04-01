import {FILE_UPLOAD_CATEGORY, INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {FILE_API_CONFIG_PUBLIC_BUCKET} from '@core-adapter/_lib/constant/inputs';

/**
 * Returns the form schema for employee create/update modal
 * @param t - Translation function
 * @param isEditMode - Whether the form is in edit mode (email disabled)
 * @returns Array of InputSchema for form
 */
export const getDocumentFormSchema = ({t, isEditMode}: {t: ITranslateFunction; isEditMode: boolean}): InputSchema[] => [
	...(!isEditMode
		? [
				{
					name: 'file_key',
					inputType: INPUT_TYPE.FILE_UPLOAD,
					label: t('file'),
					fileInputType: 'DROPZONE' as const,
					fileUploadCategory: FILE_UPLOAD_CATEGORY.DOCUMENT,
					accept: ['apng', 'png', 'jpg'],
					variant: 'outline',
					validations: [{rule: 'required' as const}],
					dropzoneProps: {
						maxFiles: 1,
						maxSize: 10,
						deleteOnSubmit: true
					},
					fileApiConfig: FILE_API_CONFIG_PUBLIC_BUCKET,
					multiple: false,
					columnsSpan: 12
				} as InputSchema
			]
		: []),
	{
		name: 'file_name',
		inputType: INPUT_TYPE.TEXT,
		label: t('file_name'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}],
		columnsSpan: 12
	},
	{
		name: 'description',
		inputType: INPUT_TYPE.TEXT_AREA,
		label: t('description'),
		placeholder: t('enter'),
		columnsSpan: 12
	}
];
