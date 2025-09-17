import {
	FILE_INPUT_TYPE,
	FILE_UPLOAD_CATEGORY,
	INPUT_TYPE
} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, ValidationRuleType} from '@bloovo/web-core/ui';
import {MIME_TYPES} from '@mantine/dropzone';
import {SHOW_ON_MAP_KEY} from '../constants/lookups.constant';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';

/**
 * 🔑 Helpers to reduce duplication
 */
const buildTranslationField = ({
	lang,
	t,
	lookupType,
	hintKey,
	regex
}: {
	lang: 'AR' | 'EN';
	t: ITranslateFunction;
	lookupType?: string;
	hintKey?: string;
	regex?: string;
}): InputSchema => ({
	name: `translations.${lang}.${lookupType}`,
	valuePath: `translations.${lang}.${lookupType}`,
	label: lang === 'AR' ? t('name_ar') : t('name_en'),
	placeholder: t('enter'),
	inputType: INPUT_TYPE.TEXT,
	validations: [
		{rule: 'required'},
		...(regex ? [{rule: 'regex' as ValidationRuleType, value: regex}] : [])
	],
	...(hintKey ? {inputHint: t(hintKey)} : {})
});

/**
 * AR + EN together
 */
const buildTranslationFields = ({
	t,
	lookupType,
	hintKey,
	regex
}: {
	t: ITranslateFunction;
	lookupType?: string;
	hintKey?: string;
	regex?: string;
}): InputSchema[] => [
	buildTranslationField({lang: 'AR', t, lookupType, hintKey}),
	buildTranslationField({lang: 'EN', t, lookupType, hintKey, regex})
];

/**
 * Default lookup: Arabic + English names (no hint)
 */
export const getLookupSchemaBaseForm = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => buildTranslationFields({t, lookupType});

/**
 * Hinted bases (alpha_num / alpha_num_space)
 */
export const getLookupSchemaAlphaNum = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] =>
	buildTranslationFields({
		t,
		lookupType,
		hintKey: 'alpha_num_hint'
	});

export const getLookupSchemaAlphaNumSpace = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] =>
	buildTranslationFields({
		t,
		lookupType,
		hintKey: 'alpha_num_space_hint'
	});

/**
 * Experience Levels: EN/AR names + from/to numbers
 */
export const getExperienceLevelSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => [
	...getLookupSchemaAlphaNumSpace({t, lookupType}),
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
 * Skills: EN/AR + hint (alpha_num)
 */
export const getSkillsSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] =>
	buildTranslationFields({
		t,
		lookupType,
		hintKey: 'alpha_num_hint',
		regex: '^[a-zA-Z0-9 ]{2,100}$'
	});

/**
 * Study Majors: EN/AR + alpha_num_space hint
 */
export const getStudyMajorsSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] =>
	buildTranslationFields({
		t,
		lookupType,
		hintKey: 'alpha_num_space_hint',
		regex: '^[a-zA-Z0-9 ]{4,100}$'
	});

/**
 * Sectors / Benefits: EN/AR + icon upload
 */
export const getJobPostSectorsSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => [
	...getLookupSchemaAlphaNum({t, lookupType}),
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
		dropzoneProps: {maxSize: 5, deleteOnSubmit: true},
		multiple: false,
		fileApiConfig: FILE_API_CONFIG
	}
];

export const getBenefitsSchema = getJobPostSectorsSchema;

/**
 * Certificates: EN/AR names (alpha_num hint) + note
 */
export const getCertificatesSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => [...getLookupSchemaAlphaNum({t, lookupType})];

export const getWithNoteSchemaAlphaNum = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => getLookupSchemaAlphaNum({t, lookupType});

export const getWithNoteSchemaAlphaNumSpace = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => getLookupSchemaAlphaNumSpace({t, lookupType});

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
