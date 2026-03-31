import {INPUT_TYPE} from '@bloovo/web-core/constants';
import type {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {LOOKUPS_API_LINKS} from '@settings/_lib/constants/api';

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
			api: LOOKUPS_API_LINKS.CURRENCIES({lookupType: 'job_post'})
		},
		options: ({data}): IKbOption[] =>
			Array.isArray(data)
				? (data as unknown[]).map((row) => ({
						id: row._id,
						value: row._id,
						label: row.name ?? row.abbreviation ?? row._id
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
			api: LOOKUPS_API_LINKS.CURRENCIES({lookupType: 'job_post'})
		},
		options: ({data}): IKbOption[] =>
			Array.isArray(data)
				? (data as unknown[]).map((row) => ({
						id: row._id,
						value: row._id,
						label: row.name ?? row.abbreviation ?? row._id
					}))
				: [],
		disabled: isEdit
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'exchange_rate',
		label: t('exchange_rate'),
		placeholder: t('enter_exchange_rate'),
		validations: [{rule: 'required'}],
		type: 'number'
	}
];
