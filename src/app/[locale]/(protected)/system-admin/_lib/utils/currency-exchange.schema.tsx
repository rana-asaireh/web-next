import {INPUT_TYPE} from '@bloovo/web-core/constants';
import type {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {LOOKUP_LINKS} from '@settings/_lib/constants/api';
import {CURRENCY_EXCHANGE} from '@system-admin/_lib/constants/constants';
import {
	ICurrencyExchangeFormSchemaArgs,
	ICurrencyLookupRow
} from '@system-admin/_lib/models/currency-exchange.interface';
import {getFieldTranslation} from '@bloovo/web-core/utils';

export const getCurrencyExchangeFormSchema = ({t, isEdit, locale}: ICurrencyExchangeFormSchemaArgs): InputSchema[] => [
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'from_currency',
		label: t('from_currency'),
		placeholder: t('select'),
		validations: [{rule: 'required'}],
		searchable: true,
		SWRConfig,
		dropdownConfig: {
			api: LOOKUP_LINKS.CURRENCIES({lookupType: 'job_post'})
		},
		options: ({data}): IKbOption[] =>
			(data as ICurrencyLookupRow[]).map((row) => ({
				id: row._id,
				value: row._id,
				label: getFieldTranslation({locale, field: row})
			})),
		disabled: isEdit
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'to_currency',
		label: t('to_currency'),
		placeholder: t('select'),
		validations: [{rule: 'required'}],
		searchable: true,
		SWRConfig,
		dropdownConfig: {
			api: LOOKUP_LINKS.CURRENCIES({lookupType: 'job_post'})
		},
		options: ({data}): IKbOption[] =>
			(data as ICurrencyLookupRow[]).map((row) => ({
				id: row._id,
				value: row._id,
				label: getFieldTranslation({locale, field: row})
			})),
		disabled: isEdit
	},
	{
		inputType: INPUT_TYPE.NUMBER,
		name: 'exchange_rate',
		label: t('exchange_rate'),
		placeholder: t('enter'),
		validations: [
			{rule: 'required'},
			{
				rule: 'conditionalValidation',
				conditionalValidation: ({fieldValue}) => {
					const value = Number(fieldValue);

					return {
						isValid: value >= CURRENCY_EXCHANGE.MIN_RATE,
						message: t('value_should_be_min_or_more', {
							value: CURRENCY_EXCHANGE.MIN_RATE.toFixed(8)
						})
					};
				}
			},
			{
				rule: 'conditionalValidation',
				conditionalValidation: ({fieldValue}) => {
					const value = Number(fieldValue);

					return {
						isValid: value <= CURRENCY_EXCHANGE.MAX_RATE,
						message: t('value_should_be_max_or_less', {
							value: CURRENCY_EXCHANGE.MAX_RATE
						})
					};
				}
			}
		],
		min: CURRENCY_EXCHANGE.MIN_RATE,
		max: CURRENCY_EXCHANGE.MAX_RATE,
		step: CURRENCY_EXCHANGE.RATE_STEP,
		startValue: CURRENCY_EXCHANGE.MIN_RATE,
		allowDecimal: true,
		clampBehavior: 'none'
	}
];
