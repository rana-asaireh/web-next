import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, IKbOption} from '@bloovo/web-core/ui';
import {LOOKUP_LINKS} from '@settings/_lib/constants/api';
import {LookupsType} from '@settings/_lib/models/lookups.type';
import {getLookupOptions} from '@settings/_lib/utils/lookups';
import {IKbOptionsCallBackParams, LOOKUP_TYPES} from '@bloovo/web-core/inputs';

/**
 * Returns the filter schema for agency list page
 * @param t - Translation function
 * @param countryOptions - Country dropdown options from aggregations
 * @param cityOptions - City dropdown options from aggregations
 * @returns Array of InputSchema for filters
 */
export const getAgencyListFilterSchema = ({
	t,
	countryOptions,
	cityOptions
}: {
	t: ITranslateFunction;
	countryOptions: IKbOption[];
	cityOptions: IKbOption[];
}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'country',
		multiselect: true,
		SWRConfig,
		options: () => countryOptions,
		filterConfig: {
			accordianLabel: 'country',
			isFilterInput: true
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'city',
		multiselect: true,
		SWRConfig,
		options: () => cityOptions,
		filterConfig: {
			accordianLabel: 'city',
			isFilterInput: true
		}
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'agency_name',
		placeholder: t('enter_agency_name'),
		isDebounced: true,
		filterConfig: {accordianLabel: 'agency_name'}
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'first_name',
		placeholder: t('enter_first_name'),
		isDebounced: true,
		filterConfig: {accordianLabel: 'first_name'}
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'last_name',
		placeholder: t('enter_last_name'),
		isDebounced: true,
		filterConfig: {accordianLabel: 'last_name'}
	},
	{
		inputType: INPUT_TYPE.PHONE,
		name: 'phone_number',
		placeholder: t('enter_phone'),
		isDebounced: true,
		filterConfig: {accordianLabel: 'phone_number'}
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'email',
		placeholder: t('enter_email'),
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
		placeholder: t('enter_agency_name'),
		columnsSpan: {base: 12, md: 6},
		validations: [{rule: 'required'}]
	},
	{
		name: 'country',
		inputType: INPUT_TYPE.DROPDOWN,
		label: t('country'),
		placeholder: t('country'),
		columnsSpan: {base: 12, md: 6},
		SWRConfig,
		validations: [{rule: 'required'}],
		dropdownConfig: {
			api: `${LOOKUP_LINKS.COUNTRIES({
				lookupType: LOOKUP_TYPES.JOB_POST as LookupsType
			})}&sort=job_post:asc`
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
		placeholder: t('city'),
		columnsSpan: {base: 12, md: 6},
		SWRConfig,
		validations: [{rule: 'required'}],
		dropdownConfig: {
			api: `${LOOKUP_LINKS.CITIES({
				lookupType: LOOKUP_TYPES.JOB_POST as LookupsType
			})}&sort=job_post:asc`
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
		placeholder: t('enter_first_name'),
		columnsSpan: {base: 12, md: 6},
		validations: [{rule: 'required'}]
	},
	{
		name: 'last_name',
		inputType: INPUT_TYPE.TEXT,
		label: t('last_name'),
		placeholder: t('enter_last_name'),
		columnsSpan: {base: 12, md: 6},
		validations: [{rule: 'required'}]
	},
	{
		name: 'email',
		inputType: INPUT_TYPE.TEXT,
		label: t('email_id'),
		placeholder: t('enter_email'),
		columnsSpan: {base: 12, md: 6},
		disabled: isEditMode,
		validations: [{rule: 'required'}, {rule: 'email'}]
	},
	{
		name: 'phone_number',
		inputType: INPUT_TYPE.PHONE,
		label: t('phone_number'),
		placeholder: t('enter_phone'),
		columnsSpan: {base: 12, md: 6},
		validations: [{rule: 'required'}]
	}
];
