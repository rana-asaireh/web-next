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

export const getExperienceLevelSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] => [
	...getDefaultLookupSchemaBaseForm({
		t,
		lookupType,
		hint: 'alpha_num_space_hint'
	}),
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

export const getAgeGroupSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => [
	{
		name: 'min',
		label: t('min'),
		inputType: INPUT_TYPE.NUMBER,
		validations: [{rule: 'required'}]
	},
	{
		name: 'max',
		label: t('max'),
		inputType: INPUT_TYPE.NUMBER,
		validations: [{rule: 'required'}]
	}
];

export const getSkillsSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] =>
	getDefaultLookupSchemaBaseForm({t, lookupType, hint: 'alpha_num_hint'});

export const getStudyMajorsSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] =>
	getDefaultLookupSchemaBaseForm({
		t,
		lookupType,
		hint: 'alpha_num_space_hint'
	});

export const getJobPostSectorsSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] => [
	...getDefaultLookupSchemaBaseForm({t, lookupType, hint: 'alpha_num_hint'}),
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

export const getCertificatesSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] =>
	getDefaultLookupSchemaBaseForm({t, lookupType, hint: 'alpha_num_hint'});

export const getLanguagesSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] =>
	getDefaultLookupSchemaBaseForm({t, lookupType, hint: 'alpha_num_hint'});

export const getNoticePeriodsSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] =>
	getDefaultLookupSchemaBaseForm({t, lookupType, hint: 'alpha_num_hint'});

export const getFunctionalAreasSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] =>
	getDefaultLookupSchemaBaseForm({t, lookupType, hint: 'alpha_num_hint'});

export const getGendersSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] =>
	getDefaultLookupSchemaBaseForm({
		t,
		lookupType,
		hint: 'alpha_num_space_hint'
	});

export const getMaritalStatusesSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] =>
	getDefaultLookupSchemaBaseForm({
		t,
		lookupType,
		hint: 'alpha_num_space_hint'
	});

export const getVisaStatusesSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] =>
	getDefaultLookupSchemaBaseForm({
		t,
		lookupType,
		hint: 'alpha_num_space_hint'
	});

export const getHiringSourcesSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] =>
	getDefaultLookupSchemaBaseForm({t, lookupType, hint: 'alpha_num_hint'});

export const getHiringTypesSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
}): InputSchema[] =>
	getDefaultLookupSchemaBaseForm({t, lookupType, hint: 'alpha_num_hint'});

export const getHospitalsSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType?: LookupsType;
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
