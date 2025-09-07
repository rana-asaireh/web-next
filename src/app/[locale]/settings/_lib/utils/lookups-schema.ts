import {
	FILE_INPUT_TYPE,
	FILE_UPLOAD_CATEGORY,
	INPUT_TYPE
} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {MIME_TYPES} from '@mantine/dropzone';
import {SHOW_ON_MAP_KEY} from '../constants/lookups.constant';

/**
 * Default lookup: Arabic + English names
 */
export const getLookupSchemaBaseForm = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => [
	{
		name: `translations.AR.${lookupType}`,
		valuePath: `translations.AR.${lookupType}`,
		label: t('name_ar'),
		placeholder: t('enter'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}]
	},
	{
		name: `translations.EN.${lookupType}`,
		valuePath: `translations.EN.${lookupType}`,
		label: t('name_en'),
		placeholder: t('enter'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}]
	}
];

/**
 * Experience Levels: EN/AR + from/to numbers
 */
export const getExperienceLevelSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => [
	...getLookupSchemaBaseForm({t, lookupType}),
	{
		name: 'experienceFrom',
		label: t('experience_from'),
		inputType: INPUT_TYPE.NUMBER,
		validations: [{rule: 'required'}, {rule: 'min', value: 0}]
	},
	{
		name: 'experienceTo',
		label: t('experience_to'),
		inputType: INPUT_TYPE.NUMBER,
		validations: [{rule: 'required'}, {rule: 'min', value: 0}]
	}
];

/**
 * Age Groups OR Expected Salary Ranges: min/max numbers
 */
export const getAgeGroupSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => [
	{
		name: 'min',
		label: t('min'),
		inputType: INPUT_TYPE.NUMBER,
		min: 0,
		validations: [{rule: 'required'}]
	},
	{
		name: 'max',
		label: t('max'),
		max: 100,
		inputType: INPUT_TYPE.NUMBER,
		validations: [{rule: 'required'}]
	}
];

/**
 * Skills: EN/AR + regex validation + note under input
 */
export const getSkillsSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => [
	{
		name: `translations.EN.${lookupType}`,
		label: t('name_en'),
		inputType: INPUT_TYPE.TEXT,
		validations: [
			{rule: 'required'},
			{rule: 'regex', value: '^[a-zA-Z0-9 ]{2,100}$'}
		]
	},
	{
		name: `translations.AR.${lookupType}`,
		label: t('name_ar'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}]
	}
];

/**
 * Study Majors: EN/AR + stricter regex + note under input
 */
export const getStudyMajorsSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => [
	{
		name: `translations.EN.${lookupType}`,
		label: t('name_en'),
		inputType: INPUT_TYPE.TEXT,
		validations: [
			{rule: 'required'},
			{rule: 'regex', value: '^[a-zA-Z0-9 ]{4,100}$'}
		]
	},
	{
		name: `translations.AR.${lookupType}`,
		label: t('name_ar'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}]
	}
];

/**
 * Sectors / Benefits: EN/AR + icon upload
 */
export const getSectorsSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => [
	...getLookupSchemaBaseForm({t, lookupType}),
	{
		name: 'icon',
		label: t('icon'),
		inputType: INPUT_TYPE.FILE_UPLOAD,
		fileInputType: FILE_INPUT_TYPE.DROPZONE,
		fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
		accept: [
			MIME_TYPES.jpeg,
			MIME_TYPES.png,
			MIME_TYPES.webp,
			MIME_TYPES.avif
		],
		dropzoneProps: {
			maxSize: 5
		},
		multiple: false
	}
];

export const getBenefitsSchema = getSectorsSchema;

/**
 * Certificates: EN/AR + note under input
 */
export const getCertificatesSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => [
	...getLookupSchemaBaseForm({t, lookupType}),
	{
		name: 'note',
		label: t('note'),
		inputType: INPUT_TYPE.TEXTAREA,
		placeholder: t('enter_note')
	}
];

/**
 * Gender, Marital Status, Visa, Languages, Hiring Sources, Hiring Types: EN/AR + note under input
 */
export const getWithNoteSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => [...getLookupSchemaBaseForm({t, lookupType})];

/**
 * Hospitals: Complex custom form
 */
export const getHospitalsSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => [
	...getLookupSchemaBaseForm({t, lookupType}),
	{
		name: 'email',
		label: t('email'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}, {rule: 'email'}]
	},
	{
		name: 'cc_stakeholders',
		label: t('cc_email'),
		inputType: INPUT_TYPE.SELECT,
		multiselect: true,
		creatable: true,
		validations: [{rule: 'email'}]
	},
	{
		name: 'coordinator_name',
		label: t('coordinator_name'),
		inputType: INPUT_TYPE.TEXT
	},
	{
		name: 'coordinator_phone_number',
		label: t('coordinator_phone'),
		inputType: INPUT_TYPE.PHONE
	},
	{
		name: 'address',
		label: t('address'),
		inputType: INPUT_TYPE.TEXT
	},
	{
		name: SHOW_ON_MAP_KEY,
		inputType: INPUT_TYPE.CHECKBOX,
		options: [
			{
				id: SHOW_ON_MAP_KEY,
				value: SHOW_ON_MAP_KEY,
				label: t(SHOW_ON_MAP_KEY)
			}
		]
	}
];

export const getLocationsSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => [
	{
		name: 'name',
		label: t('name'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}]
	},
	{
		name: 'address',
		label: t('address'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}]
	},
	{
		name: SHOW_ON_MAP_KEY,
		inputType: INPUT_TYPE.CHECKBOX,
		options: [
			{
				id: SHOW_ON_MAP_KEY,
				value: SHOW_ON_MAP_KEY,
				label: t(SHOW_ON_MAP_KEY)
			}
		]
	}
];
