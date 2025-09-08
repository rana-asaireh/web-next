import {
	FILE_INPUT_TYPE,
	FILE_UPLOAD_CATEGORY,
	INPUT_TYPE
} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {MIME_TYPES} from '@mantine/dropzone';
import {SHOW_ON_MAP_KEY} from '../constants/lookups.constant';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';

/**
 * Default lookup: Arabic + English names (no hint)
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
 * Hinted bases (to avoid repeating hints everywhere)
 */
export const getLookupSchemaAlphaNum = ({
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
		validations: [{rule: 'required'}],
		inputHint: t('alpha_num_hint')
	},
	{
		name: `translations.EN.${lookupType}`,
		valuePath: `translations.EN.${lookupType}`,
		label: t('name_en'),
		placeholder: t('enter'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}],
		inputHint: t('alpha_num_hint')
	}
];

export const getLookupSchemaAlphaNumSpace = ({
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
		validations: [{rule: 'required'}],
		inputHint: t('alpha_num_space_hint')
	},
	{
		name: `translations.EN.${lookupType}`,
		valuePath: `translations.EN.${lookupType}`,
		label: t('name_en'),
		placeholder: t('enter'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}],
		inputHint: t('alpha_num_space_hint')
	}
];

/**
 * Experience Levels: EN/AR names + from/to numbers
 * (names follow alpha_num_space hint)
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
 * Age Groups OR Expected Salary Ranges: min/max numbers (no hint needed)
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
 * Skills: EN/AR + hint (alpha_num) — keep as-is, just ensure both inputs show the hint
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
			{rule: 'regex', value: '^[a-zA-Z0-9 ]{2,100}$'} // unchanged
		],
		inputHint: t('alpha_num_hint')
	},
	{
		name: `translations.AR.${lookupType}`,
		label: t('name_ar'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}],
		inputHint: t('alpha_num_hint')
	}
];

/**
 * Study Majors: EN/AR + alpha_num_space hint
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
			{rule: 'regex', value: '^[a-zA-Z0-9 ]{4,100}$'} // unchanged
		],
		inputHint: t('alpha_num_space_hint')
	},
	{
		name: `translations.AR.${lookupType}`,
		label: t('name_ar'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}],
		inputHint: t('alpha_num_space_hint')
	}
];

/**
 * Sectors / Benefits: EN/AR + icon upload
 * (names follow alpha_num hint)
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

/**
 * With-note variants: same base fields, just with the required hint type
 * (used by: gender, marital-status, visa-statuses, languages, hiring-sources, hiring-types)
 */
export const getWithNoteSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => [...getLookupSchemaBaseForm({t, lookupType})];

export const getWithNoteSchemaAlphaNum = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => [...getLookupSchemaAlphaNum({t, lookupType})];

export const getWithNoteSchemaAlphaNumSpace = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: string;
}): InputSchema[] => [...getLookupSchemaAlphaNumSpace({t, lookupType})];

/**
 * Hospitals: Complex custom form (leave names as default base without hints)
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
