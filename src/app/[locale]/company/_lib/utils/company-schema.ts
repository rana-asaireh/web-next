import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {IKbOptionsCallBackParams, LOOKUP_TYPES} from '@bloovo/web-core/inputs';
import {ITranslateFunction, LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {LOOKUPS} from '@settings/_lib/constants/lookups.constant';
import {LookupsType} from '@settings/_lib/models/lookups.type';
import {buildLookupUrl, getLookupOptions} from '@settings/_lib/utils/lookups';

/**
 * Returns the form schema for company add/edit
 * @param t - Translation function
 * @param locale - Current locale
 * @returns Array of InputSchema for form
 */
export const getCompanyFormSchema = ({
	t,
	locale = 'EN'
}: {
	t: ITranslateFunction;
	locale?: LANGUAGES_ABBREVIATION;
}): InputSchema[] => [
	{
		name: 'company_name',
		inputType: INPUT_TYPE.TEXT,
		label: t('company_name'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	},
	{
		name: 'cr_number',
		inputType: INPUT_TYPE.TEXT,
		label: t('cr_number'),
		placeholder: t('enter')
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'country',
		label: t('country'),
		placeholder: t('select'),
		columnsSpan: 6,
		dropdownConfig: {
			api: buildLookupUrl({
				lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
				lookupValue: LOOKUPS.COUNTRIES,
				queryString: '',
				listOrder: 'job_post:asc'
			})
		},
		options: ({data}: IKbOptionsCallBackParams): IKbOption[] =>
			getLookupOptions({
				data,
				lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
				locale
			})
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'city',
		label: t('city'),
		placeholder: t('select'),
		columnsSpan: 6,
		dropdownConfig: {
			api: buildLookupUrl({
				lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
				lookupValue: LOOKUPS.CITIES,
				queryString: '',
				listOrder: 'job_post:asc'
			}),
			affectingFieldKey: 'country'
		},
		options: ({data}: IKbOptionsCallBackParams): IKbOption[] =>
			getLookupOptions({
				data,
				lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
				locale
			})
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'sector',
		label: t('sector'),
		placeholder: t('select'),
		dropdownConfig: {
			api: buildLookupUrl({
				lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
				lookupValue: LOOKUPS.SECTORS,
				queryString: '',
				listOrder: 'job_post:asc'
			})
		},
		options: ({data}: IKbOptionsCallBackParams): IKbOption[] =>
			getLookupOptions({
				data,
				lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
				locale
			})
	},
	{
		name: 'contact_person_name',
		inputType: INPUT_TYPE.TEXT,
		label: t('name'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	},
	{
		name: 'contact_person_title',
		inputType: INPUT_TYPE.TEXT,
		label: t('title'),
		placeholder: t('enter'),
		columnsSpan: 6
	},
	{
		name: 'email',
		inputType: INPUT_TYPE.TEXT,
		label: t('email_id'),
		placeholder: t('enter'),
		columnsSpan: 6,
		validations: [{rule: 'required'}, {rule: 'email'}]
	},
	{
		name: 'contact_person_phone',
		inputType: INPUT_TYPE.PHONE,
		label: t('phone_number'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	}
];
