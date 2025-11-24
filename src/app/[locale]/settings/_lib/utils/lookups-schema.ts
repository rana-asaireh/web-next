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
import {LookupsType} from '../models/lookups.type';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {stringArrayToKbOptions} from '@bloovo/web-core/utils';

// -------------------------------------
// BASE DEFAULT LOOKUP SCHEMA
// -------------------------------------
export const getDefaultLookupSchemaBaseForm = ({
	t,
	lookupType,
	hint
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
	hint?: string;
}): InputSchema[] => [
	{
		name: `translations.AR.${lookupType}`,
		valuePath: `translations.AR.${lookupType}`,
		label: t('name_ar'),
		placeholder: t('enter'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}],
		...(hint ? {inputHint: t(hint)} : {})
	},
	{
		name: `translations.EN.${lookupType}`,
		valuePath: `translations.EN.${lookupType}`,
		label: t('name_en'),
		placeholder: t('enter'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}],
		...(hint ? {inputHint: t(hint)} : {})
	}
];

// -------------------------------------
// EXTENDED SCHEMAS (beyond default)
// -------------------------------------

// Experience Level (adds range fields)
export const getExperienceLevelSchema = ({
	t,
	lookupType,
	hint
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
	hint?: string;
}): InputSchema[] => [
	...getDefaultLookupSchemaBaseForm({
		t,
		lookupType,
		hint
	}),
	{
		name: 'experience_from',
		label: t('experience_from'),
		inputType: INPUT_TYPE.NUMBER,
		validations: [
			{rule: 'required'},
			{
				rule: 'lessThanField',
				message: t('this_value_must_be_less_than', {
					value: ''
				}),
				matchField: 'experience_to',
				isWithValue: true
			}
		],
		min: 0,
		max: 59
	},
	{
		name: 'experience_to',
		label: t('experience_to'),
		inputType: INPUT_TYPE.NUMBER,
		validations: [
			{rule: 'required'},
			{
				rule: 'greaterThanField',
				message: t('this_value_must_be_more_than', {
					value: ''
				}),
				matchField: 'experience_from',
				isWithValue: true
			}
		],
		min: 1,
		max: 60
	}
];

// Age Groups (min/max values)
export const getAgeGroupSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => [
	{
		name: 'min',
		label: t('min'),
		inputType: INPUT_TYPE.NUMBER,
		validations: [
			{rule: 'required'},
			{
				rule: 'lessThanField',
				message: t('this_value_must_be_less_than', {
					value: ''
				}),
				matchField: 'max',
				isWithValue: true
			}
		],
		min: 0,
		max: 99
	},
	{
		name: 'max',
		label: t('max'),
		inputType: INPUT_TYPE.NUMBER,
		validations: [
			{rule: 'required'},
			{
				rule: 'greaterThanField',
				message: t('this_value_must_be_more_than', {
					value: ''
				}),
				matchField: 'min',
				isWithValue: true
			}
		],
		min: 1,
		max: 100
	}
];

// Job Post Sectors (adds icon upload)
export const getJobPostSectorsSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] => [
	...getDefaultLookupSchemaBaseForm({t, lookupType}),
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

export const getBenefitsSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] => [
	...getDefaultLookupSchemaBaseForm({t, lookupType}),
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

// Hospitals (adds contact details, map toggle)
export const getHospitalsSchema = ({
	t,
	lookupType,
	ccStackholdersOptions
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
	ccStackholdersOptions?: string[];
}): InputSchema[] => [
	...getDefaultLookupSchemaBaseForm({t, lookupType}),
	{
		name: 'email',
		label: t('email'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}, {rule: 'email'}]
	},
	{
		name: 'cc_stakeholders',
		label: t('cc_email'),
		inputType: INPUT_TYPE.DROPDOWN,
		multiselect: true,
		creatable: true,
		options: () => {
			return stringArrayToKbOptions({
				values: ccStackholdersOptions || []
			});
		},
		SWRConfig,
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
		inputType: INPUT_TYPE.PHONE,
		size: 'lg',
		radius: 'md'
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

// Locations (simplified, with address + map toggle)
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

// Job Post Company (adds icon upload)
export const getJobPostCompanySchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] => [
	...getDefaultLookupSchemaBaseForm({t, lookupType}),
	{
		name: 'logo',
		label: t('logo'),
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
		fileApiConfig: FILE_API_CONFIG,
		validations: [{rule: 'required'}]
	},
	{
		inputType: INPUT_TYPE.COLOR_PICKER,
		name: 'primary_color',
		label: t('heading_background'),
		disallowInput: true,
		size: 'lg',
		validations: [{rule: 'required'}]
	},
	{
		inputType: INPUT_TYPE.COLOR_PICKER,
		name: 'secondary_color',
		label: t('content_background_color'),
		disallowInput: true,
		size: 'lg',
		validations: [{rule: 'required'}]
	},
	{
		inputType: INPUT_TYPE.COLOR_PICKER,
		name: 'text_color',
		label: t('content_color'),
		disallowInput: true,
		size: 'lg',
		validations: [{rule: 'required'}]
	},
	{
		inputType: INPUT_TYPE.COLOR_PICKER,
		name: 'heading_color',
		label: t('heading_color'),
		disallowInput: true,
		size: 'lg',
		validations: [{rule: 'required'}]
	}
];

export const getRejectionReasonsSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => [
	{
		name: `translations.AR.name`,
		valuePath: `translations.AR.name`,
		label: t('name_ar'),
		placeholder: t('enter'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}]
	},
	{
		name: `translations.EN.name`,
		valuePath: `translations.EN.name`,
		label: t('name_en'),
		placeholder: t('enter'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}]
	}
];

export const getCountriesSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] => [
	...getDefaultLookupSchemaBaseForm({
		t,
		lookupType
	}),
	{
		name: `nationality_translations.AR.${lookupType}`,
		label: t('nationality_ar'),
		placeholder: t('enter'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}]
	},
	{
		name: `nationality_translations.EN.${lookupType}`,
		label: t('nationality_en'),
		placeholder: t('enter'),
		inputType: INPUT_TYPE.TEXT,
		validations: [{rule: 'required'}]
	}
];
