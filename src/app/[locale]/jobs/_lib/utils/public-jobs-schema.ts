import {MIME_TYPES} from '@mantine/dropzone';
import {INPUT_TYPE, FILE_INPUT_TYPE, FILE_UPLOAD_CATEGORY} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {getLookupOptions} from '@settings/_lib/utils/lookups';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {JOBS_API_LINKS} from '../constants/apis';

export const getReferCandidateSchema = ({t, locale}: {t: ITranslateFunction; locale: string}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'firstName',
		label: t('first_name'),
		placeholder: t('first_name'),
		validations: [{rule: 'required'}],
		columnsSpan: {base: 12, md: 4}
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'lastName',
		label: t('last_name'),
		placeholder: t('last_name'),
		validations: [{rule: 'required'}],
		columnsSpan: {base: 12, md: 4}
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'email',
		label: t('email'),
		placeholder: t('email'),
		validations: [{rule: 'required'}, {rule: 'email'}],
		columnsSpan: {base: 12, md: 4}
	},
	{
		inputType: INPUT_TYPE.PHONE,
		name: 'mobileNumber',
		label: t('phone_number'),
		placeholder: t('phone_number'),
		validations: [{rule: 'required'}],
		columnsSpan: {base: 12, md: 6}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'relationship',
		label: t('referral_relationship'),
		placeholder: t('referral_relationship'),
		dropdownConfig: {
			api: JOBS_API_LINKS.REFERRAL_RELATIONSHIP(),
			searchTermKey: 'name'
		},
		options: ({data}: IKbOptionsCallBackParams) =>
			getLookupOptions({
				data,
				lookupType: 'job_seeker',
				locale
			}),
		validations: [{rule: 'required'}],
		columnsSpan: {base: 12, md: 6},
		SWRConfig
	},
	{
		inputType: INPUT_TYPE.TEXT_AREA,
		name: 'summary',
		label: t('summary'),
		placeholder: t('summary'),
		columnsSpan: {base: 12, md: 6},
		minRows: 10
	},
	{
		inputType: INPUT_TYPE.FILE_UPLOAD,
		name: 'cv',
		label: t('cv'),
		uploadFileLabel: t('cv'),
		placeholder: t('cv'),
		fileInputType: FILE_INPUT_TYPE.DROPZONE,
		fileUploadCategory: FILE_UPLOAD_CATEGORY.CV,
		dropzoneProps: {maxSize: 3},
		validations: [{rule: 'required'}],
		accept: [MIME_TYPES.pdf, MIME_TYPES.doc, MIME_TYPES.docx],
		columnsSpan: {base: 12, md: 6},
		multiple: false
	}
];
