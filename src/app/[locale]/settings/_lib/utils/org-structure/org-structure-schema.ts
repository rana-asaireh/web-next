import {ITranslateFunction} from '@bloovo/web-core/models';
import {INPUT_TYPE, FILE_INPUT_TYPE, FILE_UPLOAD_CATEGORY} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {IMAGE_MIME_TYPES} from '@core-adapter/_lib/constant/general';
import {FILE_API_CONFIG_PUBLIC_BUCKET} from '@core-adapter/_lib/constant/inputs';

export const getImportOrgStructureSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'org_name.name',
			label: t('org_name_en'),
			placeholder: t('enter'),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'org_name.name_ar',
			label: t('org_name_ar'),
			placeholder: t('enter')
		},
		{
			inputType: INPUT_TYPE.FILE_UPLOAD,
			name: 'file',
			fileApiConfig: FILE_API_CONFIG_PUBLIC_BUCKET,
			fileInputType: FILE_INPUT_TYPE.DROPZONE,
			fileUploadCategory: FILE_UPLOAD_CATEGORY.DOCUMENT,
			accept: ['.xlsx', '.xls'],
			validations: [{rule: 'required'}],
			dropzoneProps: {
				maxSize: 10,
				deleteOnSubmit: true
			}
		}
	];
};

export const getOrgStructureNameEnSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		name: 'name',
		label: t('name_of_organization'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	};
};

export const getOrgStructureNameArSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		name: 'name_ar',
		label: t('name_of_organization'),
		placeholder: t('enter')
	};
};

export const getOrgStructureLogoSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.FILE_UPLOAD,
		name: 'logo',
		label: t('logo'),
		accept: IMAGE_MIME_TYPES,
		fileApiConfig: FILE_API_CONFIG,
		fileInputType: FILE_INPUT_TYPE.DROPZONE,
		fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
		columnsSpan: 12,
		dropzoneProps: {
			maxSize: 3,
			deleteOnSubmit: true
		}
	};
};

export const getOrgStructureLogoArSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.FILE_UPLOAD,
		name: 'logo_ar',
		label: t('logo'),
		accept: IMAGE_MIME_TYPES,
		fileApiConfig: FILE_API_CONFIG,
		fileInputType: FILE_INPUT_TYPE.DROPZONE,
		fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
		columnsSpan: 12,
		dropzoneProps: {
			maxSize: 3,
			deleteOnSubmit: true
		}
	};
};

export const getOrgStructureCounterSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.NUMBER,
		name: 'orgLevelsCounter',
		label: t('number_of_levels'),
		min: 1,
		validations: [{rule: 'required'}],
		isDebounced: true
	};
};

export const getOrgStructureLevelSchema = ({
	t,
	index,
	lang
}: {
	t: ITranslateFunction;
	index: number;
	lang: string;
}): InputSchema => {
	const isEnglish = lang === 'EN';
	const nameField = isEnglish ? 'name_en' : 'name_ar';

	return {
		inputType: INPUT_TYPE.TEXT,
		name: `levels.${index}.${nameField}`,
		label: `${t('level')} ${index + 1}`,
		placeholder: t('enter'),
		validations: [{rule: 'required'}],
		isDebounced: true
	};
};
