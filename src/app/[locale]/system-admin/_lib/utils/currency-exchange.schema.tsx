import {INPUT_TYPE} from '@bloovo/web-core/constants';
import type {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {LOOKUP_LINKS} from '@settings/_lib/constants/api';
import {
	CURRENCY_EXCHANGE_MAX_RATE,
	CURRENCY_EXCHANGE_MIN_RATE,
	CURRENCY_EXCHANGE_RATE_STEP
} from '@system-admin/_lib/constants/constants';
import {ICurrencyLookupRow} from '@system-admin/_lib/models/system-admin.interface';

export const getCurrencyExchangeFormSchema = ({
	t,
	isEdit
}: {
	t: (key: string) => string;
	isEdit: boolean;
}): InputSchema[] => [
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
			Array.isArray(data)
				? (data as ICurrencyLookupRow[]).map((row) => ({
						id: row._id,
						value: row._id,
						label: row.name
					}))
				: [],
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
			Array.isArray(data)
				? (data as ICurrencyLookupRow[]).map((row) => ({
						id: row._id,
						value: row._id,
						label: row.name
					}))
				: [],
		disabled: isEdit
	},
	{
		inputType: INPUT_TYPE.NUMBER,
		name: 'exchange_rate',
		label: t('exchange_rate'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}],
		min: CURRENCY_EXCHANGE_MIN_RATE,
		max: CURRENCY_EXCHANGE_MAX_RATE,
		step: CURRENCY_EXCHANGE_RATE_STEP,
		allowDecimal: true,
		clampBehavior: 'strict'
	}
];
