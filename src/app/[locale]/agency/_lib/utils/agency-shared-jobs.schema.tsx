import {IKbValidationRule, InputSchema} from '@bloovo/web-core/ui';
import {FILE_UPLOAD_CATEGORY, INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {FILE_API_CONFIG, FILE_API_CONFIG_PUBLIC_BUCKET} from '@core-adapter/_lib/constant/inputs';
import {LOOKUP_LINKS} from '@bloovo/web-core/inputs';
import {MIME_TYPES} from '@mantine/dropzone';
import {IFieldCustomization} from '@agency/_lib/models/agency-shared-jobs.interface';

export const getAgencySharedJobsFilterSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'sector',
			placeholder: t('select'),
			multiselect: true,
			SWRConfig,
			options: () => [],
			filterConfig: {
				accordianLabel: 'sector',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'functional_area',
			placeholder: t('select'),
			multiselect: true,
			SWRConfig,
			options: () => [],
			filterConfig: {
				accordianLabel: 'functional_area',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'job_type',
			placeholder: t('select'),
			multiselect: true,
			SWRConfig,
			options: () => [],
			filterConfig: {
				accordianLabel: 'job_type',
				isFilterInput: true
			}
		}
	];
};

export const getBulkCvUploadSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		name: 'import_file',
		inputType: INPUT_TYPE.FILE_UPLOAD,
		label: t('job_template'),
		placeholder: t('upload_job_template'),
		fileInputType: 'DROPZONE',
		fileUploadCategory: FILE_UPLOAD_CATEGORY.DOCUMENT,
		accept: ['.xlsx', '.xls'],
		variant: 'outline',
		validations: [{rule: 'required'}],
		dropzoneProps: {
			maxFiles: 1,
			maxSize: 10,
			deleteOnSubmit: true
		},
		fileApiConfig: FILE_API_CONFIG_PUBLIC_BUCKET,
		multiple: false
	};
};

// Helper function to get required validation based on field customization
const getRequiredValidation = (
	fieldsValidations: IFieldCustomization,
	fieldName: keyof IFieldCustomization,
	additionalValidations: IKbValidationRule[] = []
): IKbValidationRule[] => {
	const validations: IKbValidationRule[] = fieldsValidations[fieldName] ? [{rule: 'required'}] : [];

	return [...validations, ...additionalValidations];
};

// Default column span configuration
const DEFAULT_COLUMN_SPAN = {md: 6, lg: 4};
const FULL_WIDTH_COLUMN_SPAN = {md: 12, lg: 4};

export const getUploadCvSchema = ({
	t,
	isAgencyCandidateProtectedWorkFlow,
	fieldsValidations = {}
}: {
	t: ITranslateFunction;
	isAgencyCandidateProtectedWorkFlow: boolean;
	fieldsValidations?: IFieldCustomization;
}): InputSchema[] => {
	// Base fields that are always shown
	const baseFields: InputSchema[] = [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'first_name',
			label: t('last_name_field'),
			placeholder: t('enter'),
			validations: getRequiredValidation(fieldsValidations, 'first_name'),
			columnsSpan: DEFAULT_COLUMN_SPAN,
			inputHint: t('input_hint')
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'last_name',
			label: t('last_name'),
			placeholder: t('enter'),
			validations: getRequiredValidation(fieldsValidations, 'last_name'),
			columnsSpan: DEFAULT_COLUMN_SPAN,
			inputHint: t('input_hint')
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'email',
			label: t('email_field'),
			placeholder: t('enter'),
			validations: getRequiredValidation(fieldsValidations, 'email', [{rule: 'email'}]),
			columnsSpan: DEFAULT_COLUMN_SPAN
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'job_title',
			label: t('title_filed'),
			placeholder: t('enter'),
			columnsSpan: DEFAULT_COLUMN_SPAN,
			validations: getRequiredValidation(fieldsValidations, 'job_title')
		}
	];

	// Date of birth field (protected workflow excluded)
	const dateOfBirthField: InputSchema[] = !isAgencyCandidateProtectedWorkFlow
		? [
				{
					inputType: INPUT_TYPE.DATE_PICKER,
					name: 'date_of_birth',
					label: t('date_of_birth'),
					placeholder: t('enter'),
					columnsSpan: DEFAULT_COLUMN_SPAN,
					validations: getRequiredValidation(fieldsValidations, 'date_of_birth'),
					outputDateFormatPattern: 'YYYY-MM-DD'
				}
			]
		: [];

	// Common lookup fields
	const commonLookupFields: InputSchema[] = [
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'gender',
			label: t('gender'),
			placeholder: t('select'),
			options: [],
			lookup: {key: LOOKUP_LINKS.GENDERS, type: 'job_seeker'},
			columnsSpan: DEFAULT_COLUMN_SPAN,
			SWRConfig,
			validations: getRequiredValidation(fieldsValidations, 'gender')
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'nationality',
			label: t('nationality'),
			options: [],
			lookup: {key: LOOKUP_LINKS.COUNTRIES, type: 'job_seeker'},
			columnsSpan: DEFAULT_COLUMN_SPAN,
			SWRConfig,
			placeholder: t('select'),
			validations: getRequiredValidation(fieldsValidations, 'nationality')
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'highest_education',
			label: t('educational_qualification'),
			options: [],
			lookup: {key: LOOKUP_LINKS.EDUCATIONAL_LEVELS, type: 'job_seeker'},
			columnsSpan: DEFAULT_COLUMN_SPAN,
			SWRConfig,
			placeholder: t('select'),
			validations: getRequiredValidation(fieldsValidations, 'highest_education')
		}
	];

	// Location related fields (protected workflow excluded)
	const locationFields: InputSchema[] = !isAgencyCandidateProtectedWorkFlow
		? [
				{
					inputType: INPUT_TYPE.LOOKUP,
					name: 'current_country_of_residence',
					label: t('current_location'),
					options: [],
					lookup: {key: LOOKUP_LINKS.COUNTRIES, type: 'job_seeker'},
					columnsSpan: DEFAULT_COLUMN_SPAN,
					SWRConfig,
					placeholder: t('select'),
					validations: getRequiredValidation(fieldsValidations, 'current_country_of_residence')
				},
				{
					name: 'current_city_of_residence',
					label: t('city'),
					inputType: INPUT_TYPE.LOOKUP,
					SWRConfig,
					valuePath: 'current_city_of_residence',
					options: [],
					lookup: {
						key: LOOKUP_LINKS.CITIES,
						dependentKey: 'current_country_of_residence',
						type: 'job_seeker'
					},
					columnsSpan: DEFAULT_COLUMN_SPAN,
					validations: getRequiredValidation(fieldsValidations, 'current_city_of_residence')
				},
				{
					inputType: INPUT_TYPE.LOOKUP,
					name: 'sector_experience',
					label: t('sector_experience'),
					placeholder: t('select'),
					options: [],
					lookup: {key: LOOKUP_LINKS.SECTORS, type: 'job_seeker'},
					columnsSpan: DEFAULT_COLUMN_SPAN,
					SWRConfig,
					validations: getRequiredValidation(fieldsValidations, 'sector_experience')
				}
			]
		: [];

	// Experience field (always shown)
	const experienceField: InputSchema[] = [
		{
			inputType: INPUT_TYPE.NUMBER,
			name: 'years_of_experience',
			label: t('years_of_experience'),
			placeholder: t('enter'),
			columnsSpan: DEFAULT_COLUMN_SPAN,
			min: 0,
			max: 60,
			validations: getRequiredValidation(fieldsValidations, 'years_of_experience')
		}
	];

	// Salary and availability fields (protected workflow excluded)
	const salaryAndAvailabilityFields: InputSchema[] = !isAgencyCandidateProtectedWorkFlow
		? [
				{
					inputType: INPUT_TYPE.NUMBER,
					name: 'last_month_salary',
					label: t('current_salary'),
					placeholder: t('enter'),
					columnsSpan: DEFAULT_COLUMN_SPAN,
					min: 0,

					validations: getRequiredValidation(fieldsValidations, 'current_salary')
				},
				{
					inputType: INPUT_TYPE.NUMBER,
					name: 'expected_monthly_salary',
					label: t('expected_monthly_salary'),
					placeholder: t('enter'),
					columnsSpan: DEFAULT_COLUMN_SPAN,
					min: 0,

					validations: getRequiredValidation(fieldsValidations, 'expected_monthly_salary')
				},
				{
					inputType: INPUT_TYPE.DATE_PICKER,
					name: 'availability',
					label: t('availability'),
					placeholder: t('enter'),
					columnsSpan: DEFAULT_COLUMN_SPAN,
					validations: getRequiredValidation(fieldsValidations, 'availability'),
					outputDateFormatPattern: 'YYYY-MM-DD'
				}
			]
		: [];

	// Phone field (always shown)
	const phoneField: InputSchema[] = [
		{
			inputType: INPUT_TYPE.PHONE,
			name: 'mobile_number',
			label: t('phone'),
			placeholder: t('enter'),
			columnsSpan: DEFAULT_COLUMN_SPAN,
			validations: getRequiredValidation(fieldsValidations, 'mobile_number')
		}
	];

	// Visa and summary fields (protected workflow excluded)
	const visaAndSummaryFields: InputSchema[] = !isAgencyCandidateProtectedWorkFlow
		? [
				{
					inputType: INPUT_TYPE.LOOKUP,
					name: 'visa_status',
					label: t('visa_status'),
					placeholder: t('select'),
					options: [],
					lookup: {key: LOOKUP_LINKS.VISA_STATUSES, type: 'job_seeker'},
					columnsSpan: DEFAULT_COLUMN_SPAN,
					SWRConfig,
					validations: getRequiredValidation(fieldsValidations, 'visa_status')
				},
				{
					inputType: INPUT_TYPE.DATE_PICKER,
					name: 'visa_expiry_date',
					label: t('visa_expiry_date'),
					placeholder: t('enter'),
					columnsSpan: DEFAULT_COLUMN_SPAN,
					validations: getRequiredValidation(fieldsValidations, 'visa_expiry_date'),
					outputDateFormatPattern: 'YYYY-MM-DD'
				}
			]
		: [];

	// File upload fields (always shown)

	// Combine all fields in the correct order
	return [
		...baseFields,
		...dateOfBirthField,
		...commonLookupFields,
		...locationFields,
		...experienceField,
		...salaryAndAvailabilityFields,
		...phoneField,
		...visaAndSummaryFields
	];
};
export const getFileUploadFields = ({
	t,
	isAgencyCandidateProtectedWorkFlow,
	fieldsValidations = {}
}: {
	t: ITranslateFunction;
	isAgencyCandidateProtectedWorkFlow: boolean;
	fieldsValidations?: IFieldCustomization;
}): InputSchema[] => {
	return [
		...(!isAgencyCandidateProtectedWorkFlow
			? [
					{
						name: 'summary',
						inputType: INPUT_TYPE.TEXT_AREA,
						placeholder: t('summary'),
						minRows: 7,
						validations: getRequiredValidation(fieldsValidations, 'summary'),
						columnsSpan: FULL_WIDTH_COLUMN_SPAN
					}
				]
			: []),
		{
			name: 'profile_picture',
			inputType: INPUT_TYPE.FILE_UPLOAD,
			label: t('profile_picture'),
			placeholder: t('profile_picture'),
			fileInputType: 'DROPZONE',
			fileUploadCategory: FILE_UPLOAD_CATEGORY.DOCUMENT,
			accept: [MIME_TYPES.png, MIME_TYPES.jpeg, MIME_TYPES.avif, 'apng'],
			variant: 'outline',
			dropzoneProps: {maxFiles: 1, maxSize: 3, deleteOnSubmit: true},
			fileApiConfig: FILE_API_CONFIG_PUBLIC_BUCKET,
			multiple: false,
			columnsSpan: isAgencyCandidateProtectedWorkFlow ? {md: 12, lg: 6} : FULL_WIDTH_COLUMN_SPAN,
			validations: getRequiredValidation(fieldsValidations, 'profile_picture')
		},
		{
			name: 'cv_link',
			inputType: INPUT_TYPE.FILE_UPLOAD,
			label: t('cv'),
			placeholder: t('cv'),
			fileInputType: 'DROPZONE',
			fileUploadCategory: FILE_UPLOAD_CATEGORY.DOCUMENT,
			accept: ['pdf'],
			variant: 'outline',
			dropzoneProps: {maxFiles: 1, maxSize: 3, deleteOnSubmit: true},
			fileApiConfig: {...FILE_API_CONFIG, withLocalApiServer: true},
			multiple: false,
			columnsSpan: isAgencyCandidateProtectedWorkFlow ? {md: 12, lg: 6} : FULL_WIDTH_COLUMN_SPAN,
			validations: getRequiredValidation(fieldsValidations, 'cv')
		}
	];
};
export const addCertificatesSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'certificate',
			label: t('certificate'),
			placeholder: t('enter'),
			validations: [{rule: 'required'}],
			columnsSpan: {md: 12, lg: 6}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'institute_name',
			label: t('institute_name'),
			placeholder: t('enter'),
			validations: [{rule: 'required'}],
			columnsSpan: {md: 12, lg: 6}
		},
		{
			inputType: INPUT_TYPE.DATE_PICKER,
			name: 'start_date',
			label: t('start_date'),
			placeholder: t('enter'),
			columnsSpan: {md: 12, lg: 6},
			outputDateFormatPattern: 'YYYY-MM-DD',
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.DATE_PICKER,
			name: 'end_date',
			label: t('end_date'),
			placeholder: t('enter'),
			columnsSpan: {md: 12, lg: 6},
			outputDateFormatPattern: 'YYYY-MM-DD'
		},
		{
			name: 'document',
			inputType: INPUT_TYPE.FILE_UPLOAD,
			label: t('document'),
			placeholder: t('document'),
			fileInputType: 'DROPZONE',
			fileUploadCategory: FILE_UPLOAD_CATEGORY.DOCUMENT,
			accept: ['pdf'],
			variant: 'outline',
			dropzoneProps: {maxFiles: 1, maxSize: 3, deleteOnSubmit: true},
			fileApiConfig: {...FILE_API_CONFIG_PUBLIC_BUCKET, withLocalApiServer: true},
			multiple: false,
			validations: [{rule: 'required'}]
		}
	];
};
