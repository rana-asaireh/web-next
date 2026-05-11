import {LOOKUP_LINKS} from '@settings/_lib/constants/api';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {InputSchema} from '@bloovo/web-core/ui';
import {getLookupOptions} from '@settings/_lib/utils/lookups';
import {ICurrency} from '@settings/_lib/models/website-settings.interface';

export const getDefaultValuesJobSeekerSchema = ({
	t,
	locale
}: {
	t: ITranslateFunction;
	locale: string;
}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'jobseeker_country_of_residence',
		label: t('country_of_residence'),
		placeholder: t('select'),
		options: ({data}: IKbOptionsCallBackParams) =>
			getLookupOptions({
				data,
				lookupType: 'job_seeker',
				locale
			}),
		dropdownConfig: {
			api: LOOKUP_LINKS.COUNTRIES({lookupType: 'job_seeker'})
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'jobseeker_nationality',
		label: t('nationality'),
		placeholder: t('select'),
		options: ({data}: IKbOptionsCallBackParams) =>
			getLookupOptions({
				data,
				lookupType: 'job_seeker',
				locale
			}),
		dropdownConfig: {
			api: LOOKUP_LINKS.NATIONALITIES({lookupType: 'job_seeker'})
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'jobseeker_sector',
		label: t('sector'),
		placeholder: t('select'),
		options: ({data}: IKbOptionsCallBackParams) =>
			getLookupOptions({
				data,
				lookupType: 'job_seeker',
				locale
			}),
		dropdownConfig: {
			api: LOOKUP_LINKS.SECTORS({lookupType: 'job_seeker'})
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'job_seeker_preferred_currency',
		label: t('preferred_currency'),
		placeholder: t('select'),
		dropdownConfig: {
			api: LOOKUP_LINKS.CURRENCIES({lookupType: 'job_seeker'})
		},
		options: ({data}: IKbOptionsCallBackParams) => {
			const localeKey = locale === 'AR' ? 'AR' : 'EN';

			return (data as ICurrency[]).map((currency) => ({
				id: currency._id,
				value: currency._id,
				label: currency.translations?.[localeKey]?.name
			}));
		}
	}
];

export const getDefaultValuesJobPostSchema = ({t, locale}: {t: ITranslateFunction; locale: string}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'job_post_country_of_residence',
		label: t('country_of_residence'),
		placeholder: t('select'),
		options: ({data}: IKbOptionsCallBackParams) =>
			getLookupOptions({
				data,
				lookupType: 'job_post',
				locale
			}),
		dropdownConfig: {
			api: LOOKUP_LINKS.COUNTRIES({lookupType: 'job_post'})
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'job_post_city',
		label: t('city_of_the_job'),
		placeholder: t('select'),
		options: ({data}: IKbOptionsCallBackParams) =>
			getLookupOptions({
				data,
				lookupType: 'job_post',
				locale
			}),
		dropdownConfig: {
			api: LOOKUP_LINKS.CITIES({lookupType: 'job_post'}),
			affectingFieldKey: 'job_post_country_of_residence',
			affectingFieldQueryParamKey: 'country'
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'job_post_nationality',
		label: t('nationality'),
		placeholder: t('select'),
		options: ({data}: IKbOptionsCallBackParams) =>
			getLookupOptions({
				data,
				lookupType: 'job_post',
				locale
			}),
		dropdownConfig: {
			api: LOOKUP_LINKS.NATIONALITIES({lookupType: 'job_post'})
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'job_post_visa_status',
		label: t('visa_status'),
		placeholder: t('select'),
		options: ({data}: IKbOptionsCallBackParams) =>
			getLookupOptions({
				data,
				lookupType: 'job_post',
				locale
			}),
		dropdownConfig: {
			api: LOOKUP_LINKS.VISA_STATUS({lookupType: 'job_post'})
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'job_post_sector',
		label: t('sector'),
		placeholder: t('select'),
		options: ({data}: IKbOptionsCallBackParams) =>
			getLookupOptions({
				data,
				lookupType: 'job_post',
				locale
			}),
		dropdownConfig: {
			api: LOOKUP_LINKS.SECTORS({lookupType: 'job_post'})
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'job_post_minimum_education',
		label: t('minimum_education'),
		placeholder: t('select'),
		options: ({data}: IKbOptionsCallBackParams) =>
			getLookupOptions({
				data,
				lookupType: 'job_post',
				locale
			}),
		dropdownConfig: {
			api: LOOKUP_LINKS.EDUCATIONAL_LEVELS({lookupType: 'job_post'})
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'job_post_job_type',
		label: t('job_type'),
		placeholder: t('select'),
		options: ({data}: IKbOptionsCallBackParams) =>
			getLookupOptions({
				data,
				lookupType: 'job_post',
				locale
			}),
		dropdownConfig: {
			api: LOOKUP_LINKS.JOB_TYPES({lookupType: 'job_post'})
		}
	}
];

export const getDefaultValuesGeneralSchema = ({t, locale}: {t: ITranslateFunction; locale: string}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'default_currency',
		label: t('default_currency'),
		placeholder: t('select'),
		validations: [{rule: 'required'}],
		dropdownConfig: {
			api: LOOKUP_LINKS.CURRENCIES({lookupType: 'job_post'})
		},
		options: ({data}: IKbOptionsCallBackParams) => {
			const localeKey = locale === 'AR' ? 'AR' : 'EN';

			return (data as ICurrency[]).map((currency) => ({
				id: currency._id,
				value: currency._id,
				label: currency.translations?.[localeKey]?.name
			}));
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'phone_default_country',
		label: t('phone_default_country'),
		placeholder: t('select'),
		options: ({data}: IKbOptionsCallBackParams) =>
			getLookupOptions({
				data,
				lookupType: 'job_post',
				locale
			}),
		dropdownConfig: {
			api: LOOKUP_LINKS.COUNTRIES({lookupType: 'job_post'})
		}
	}
];
