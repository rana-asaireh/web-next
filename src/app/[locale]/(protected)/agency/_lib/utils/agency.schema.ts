import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {FILE_UPLOAD_CATEGORY, INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, IKbOption} from '@bloovo/web-core/ui';
import {LookupsType} from '@settings/_lib/models/lookups.type';
import {buildLookupUrl, getLookupOptions} from '@settings/_lib/utils/lookups';
import {IKbOptionsCallBackParams, LOOKUP_TYPES} from '@bloovo/web-core/inputs';
import {LOOKUPS} from '@settings/_lib/constants/lookups.constant';
import {FILE_API_CONFIG_PUBLIC_BUCKET} from '@core-adapter/_lib/constant/inputs';
import {AGENCY_SHARED_DOCUMENTS_TYPES} from '@agency/_lib/constants/constant';

/**
 * Returns the filter schema for agency list page
 * @param t - Translation function
 * @returns Array of InputSchema for filters
 */
export const getAgencyListFilterSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'country',
		placeholder: t('select'),
		multiselect: true,
		SWRConfig,
		options: () => [],
		filterConfig: {
			accordianLabel: 'country',
			isFilterInput: true
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'city',
		placeholder: t('select'),
		multiselect: true,
		SWRConfig,
		options: () => [],
		filterConfig: {
			accordianLabel: 'city',
			isFilterInput: true
		}
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'agency_name',
		placeholder: t('enter'),
		isDebounced: true,
		filterConfig: {accordianLabel: 'agency_name'}
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'first_name',
		placeholder: t('enter'),
		isDebounced: true,
		filterConfig: {accordianLabel: 'first_name'}
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'last_name',
		placeholder: t('enter'),
		isDebounced: true,
		filterConfig: {accordianLabel: 'last_name'}
	},
	{
		inputType: INPUT_TYPE.PHONE,
		name: 'phone_number',
		placeholder: t('enter'),
		isDebounced: true,
		filterConfig: {accordianLabel: 'phone_number'}
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'email',
		placeholder: t('enter'),
		validations: [{rule: 'email'}],
		isDebounced: true,
		filterConfig: {accordianLabel: 'email'}
	}
];

export const getAgencyFormSchema = ({
	t,
	locale,
	isEditMode = false
}: {
	t: ITranslateFunction;
	locale: string;
	isEditMode?: boolean;
}): InputSchema[] => [
	{
		name: 'name',
		inputType: INPUT_TYPE.TEXT,
		label: t('name'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	},
	{
		name: 'country',
		inputType: INPUT_TYPE.DROPDOWN,
		label: t('country'),
		placeholder: t('select'),
		SWRConfig,
		validations: [{rule: 'required'}],
		dropdownConfig: {
			api: buildLookupUrl({
				lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
				lookupValue: LOOKUPS.COUNTRIES
			})
		},
		options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
			return getLookupOptions({
				data,
				lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
				locale
			});
		}
	},
	{
		name: 'city',
		inputType: INPUT_TYPE.DROPDOWN,
		label: t('city'),
		placeholder: t('select'),
		SWRConfig,
		validations: [{rule: 'required'}],
		dropdownConfig: {
			api: buildLookupUrl({
				lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
				lookupValue: LOOKUPS.CITIES
			}),
			affectingFieldKey: 'country'
		},
		options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
			return getLookupOptions({
				data,
				lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
				locale
			});
		}
	},
	{
		name: 'first_name',
		inputType: INPUT_TYPE.TEXT,
		label: t('first_name'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	},
	{
		name: 'last_name',
		inputType: INPUT_TYPE.TEXT,
		label: t('last_name'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	},
	{
		name: 'email',
		inputType: INPUT_TYPE.TEXT,
		label: t('email_id'),
		placeholder: t('enter'),
		disabled: isEditMode,
		validations: [{rule: 'required'}, {rule: 'email'}]
	},
	{
		name: 'phone_number',
		inputType: INPUT_TYPE.PHONE,
		label: t('phone_number'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	}
];
export const getDocumentFormSchema = ({t, isEditMode}: {t: ITranslateFunction; isEditMode: boolean}): InputSchema[] => [
	...(!isEditMode
		? [
				{
					name: 'file_key',
					inputType: INPUT_TYPE.FILE_UPLOAD,
					label: t('file'),
					fileInputType: 'DROPZONE' as const,
					fileUploadCategory: FILE_UPLOAD_CATEGORY.DOCUMENT,
					accept: AGENCY_SHARED_DOCUMENTS_TYPES,
					variant: 'outline',
					validations: [{rule: 'required' as const}],
					dropzoneProps: {
						maxFiles: 1,
						maxSize: 10,
						deleteOnSubmit: true
					},
					fileApiConfig: FILE_API_CONFIG_PUBLIC_BUCKET,
					multiple: false
				} as InputSchema
			]
		: []),
	{
		name: 'file_name',
		inputType: INPUT_TYPE.TEXT,
		label: t('file_name'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	},
	{
		name: 'description',
		inputType: INPUT_TYPE.TEXT_AREA,
		label: t('description'),
		placeholder: t('enter')
	}
];
