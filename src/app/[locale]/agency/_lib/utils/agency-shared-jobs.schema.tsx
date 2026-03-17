import {InputSchema} from '@bloovo/web-core/ui';
import {FILE_UPLOAD_CATEGORY, INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {FILE_API_CONFIG_PUBLIC_BUCKET} from '@core-adapter/_lib/constant/inputs';
import {LOOKUP_LINKS} from '@bloovo/web-core/inputs';
import {MIME_TYPES} from '@mantine/dropzone';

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

export const getUploadCvSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'first_name',
			label: t('last_name_field'),
			placeholder: t('enter'),
			validations: [{rule: 'required'}],
			columnsSpan: {md: 6, lg: 4},
			inputHint: t('input_hint')
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'last_name',
			label: t('last_name'),
			placeholder: t('enter'),
			validations: [{rule: 'required'}],
			columnsSpan: {md: 6, lg: 4},
			inputHint: t('input_hint')
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'email',
			label: t('email_field'),
			placeholder: t('enter'),
			validations: [{rule: 'email'}],
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'job_title',
			label: t('title_filed'),
			placeholder: t('enter'),
			columnsSpan: {md: 6, lg: 4}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'gender',
			label: t('gender'),
			placeholder: t('select'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.GENDERS,
				type: 'job_post'
			},
			columnsSpan: {md: 6, lg: 4},
			SWRConfig
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'nationality',
			label: t('nationality'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.COUNTRIES,
				type: 'job_post'
			},
			columnsSpan: {md: 6, lg: 4},
			SWRConfig,
			placeholder: t('select')
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'highest_education',
			label: t('educational_qualification'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.EDUCATIONAL_LEVELS,
				type: 'job_post'
			},
			columnsSpan: {md: 6, lg: 4},
			SWRConfig,
			placeholder: t('select')
		},
		{
			inputType: INPUT_TYPE.NUMBER,
			name: 'years_of_experience',
			label: t('years_of_experience'),
			placeholder: t('enter'),
			columnsSpan: {md: 6, lg: 4},
			min: 0,
			max: 60
		},
		{
			inputType: INPUT_TYPE.PHONE,
			name: 'mobile_number',
			label: t('phone'),
			placeholder: t('enter'),
			columnsSpan: {md: 6, lg: 4}
		},
		{
			name: 'profile_picture',
			inputType: INPUT_TYPE.FILE_UPLOAD,
			label: t('profile_picture'),
			placeholder: t('profile_picture'),
			fileInputType: 'DROPZONE',
			fileUploadCategory: FILE_UPLOAD_CATEGORY.DOCUMENT,
			accept: [MIME_TYPES.png, MIME_TYPES.jpeg, MIME_TYPES.avif, 'apng'],
			variant: 'outline',
			validations: [{rule: 'required'}],
			dropzoneProps: {
				maxFiles: 1,
				maxSize: 3,
				deleteOnSubmit: true
			},
			fileApiConfig: FILE_API_CONFIG_PUBLIC_BUCKET,
			multiple: false,
			columnsSpan: {md: 12, lg: 6}
		},
		{
			name: 'cv_link',
			inputType: INPUT_TYPE.FILE_UPLOAD,
			label: t('cv'),
			placeholder: t('cv'),
			fileInputType: 'DROPZONE',
			fileUploadCategory: FILE_UPLOAD_CATEGORY.DOCUMENT,
			accept: ['pdf', 'doc', 'docx'],
			variant: 'outline',
			validations: [{rule: 'required'}],
			dropzoneProps: {
				maxFiles: 1,
				maxSize: 3,
				deleteOnSubmit: true
			},
			fileApiConfig: FILE_API_CONFIG_PUBLIC_BUCKET,
			multiple: false,
			columnsSpan: {md: 12, lg: 6}
		}
	];
};
