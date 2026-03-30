import {ITranslateFunction} from '@bloovo/web-core/models';
import {INPUT_TYPE, FILE_INPUT_TYPE, FILE_UPLOAD_CATEGORY} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {FILE_API_CONFIG_PUBLIC_BUCKET} from '@core-adapter/_lib/constant/inputs';
import {MIME_TYPES} from '@mantine/dropzone';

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

export const getOrgStructureNameSchema = ({
	t,
	lang,
	defaultLangAbbr
}: {
	t: ITranslateFunction;
	lang: string;
	defaultLangAbbr: string | undefined;
}): InputSchema => {
	const isDefaultLang = lang?.toUpperCase() === defaultLangAbbr?.toUpperCase();

	return {
		inputType: INPUT_TYPE.TEXT,
		name: `translations.${lang}.name`,
		label: t('name_of_organization'),
		placeholder: t('enter'),
		isRequired: isDefaultLang,
		validations: isDefaultLang ? [{rule: 'required'}] : []
	};
};

export const getOrgStructureLogoSchema = ({t, lang}: {t: ITranslateFunction; lang: string}): InputSchema => {
	return {
		inputType: INPUT_TYPE.FILE_UPLOAD,
		name: `logoTranslations.${lang}`,
		label: t('logo'),
		accept: [MIME_TYPES.jpeg, MIME_TYPES.png, 'image/jfif', 'image/jpg'],
		fileApiConfig: FILE_API_CONFIG,
		fileInputType: FILE_INPUT_TYPE.DROPZONE,
		fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
		columnsSpan: 12,
		placeholder: t('enter'),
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

export const getOrgStructureLevelSchema = ({t, index}: {t: ITranslateFunction; index: number}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		name: `levels.${index}.name`,
		label: `${t('level')} ${index + 1}`,
		placeholder: t('enter'),
		validations: [{rule: 'required'}],
		isDebounced: true
	};
};

export const getOrgStructureLevelsArraySchema = ({
	t,
	name = 'levels',
	counterName = 'orgLevelsCounter',
	formSchemaName = false
}: {
	t: ITranslateFunction;
	name?: string;
	counterName?: string;
	formSchemaName?: boolean;
}): InputSchema => {
	const levelSchema = getOrgStructureLevelSchema({t, index: 0});

	return {
		inputType: INPUT_TYPE.COMPOSITE,
		name,
		children: [
			{
				...levelSchema,
				name: formSchemaName ? 'name' : levelSchema.name
			},
			{name: counterName, inputType: INPUT_TYPE.NUMBER}
		]
	};
};
