import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {IModuleIdDoc, IUserEmailDoc} from '@system-admin/_lib/models/technical-support.interface';
import {TECHNICAL_SUPPORT_APIS} from '@system-admin/_lib/constants/apis';

export const getTechnicalSupportDeleteSchema = ({
	t,
	modelOptions,
	idsApiPath,
	modelDisabled
}: {
	t: (key: string) => string;
	modelOptions: IKbOption[];
	idsApiPath?: string;
	modelDisabled?: boolean;
}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'model',
		label: t('models'),
		placeholder: t('select'),
		validations: [{rule: 'required'}],
		searchable: true,
		SWRConfig,
		options: (): IKbOption[] => modelOptions,
		disabled: modelDisabled
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'ids',
		label: t('object_ids'),
		placeholder: t('select'),
		validations: [{rule: 'required'}],
		multiselect: true,
		searchable: true,
		SWRConfig,
		...(idsApiPath && {dropdownConfig: {api: idsApiPath}}),
		options: ({data}): IKbOption[] =>
			Array.isArray(data)
				? (data as IModuleIdDoc[]).map((row) => ({
						id: row._id,
						value: row._id,
						label: row.name
					}))
				: [],
		disabled: !idsApiPath
	}
];

export const getTechnicalSupportChangeEmailSchema = ({t}: {t: (key: string) => string}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'email',
		label: t('user_email'),
		placeholder: t('select'),
		validations: [{rule: 'required'}],
		searchable: true,
		SWRConfig,
		dropdownConfig: {
			api: TECHNICAL_SUPPORT_APIS.USERS_EMAILS,
			searchTermKey: 'email'
		},
		options: ({data}) =>
			(data as IUserEmailDoc[]).map((row) => ({
				id: row.email,
				value: row.email,
				label: row.email
			}))
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'new_email',
		label: t('new_email'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}, {rule: 'email'}]
	}
];

export const getTechnicalSupportDeletePasswordSchema = ({t}: {t: (key: string) => string}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.PASSWORD,
		name: 'password',
		label: t('password'),
		placeholder: t('enter_your_password'),
		validations: [
			{rule: 'required'},
			{
				rule: 'min',
				value: 8,
				message: t('at_least_8_length')
			}
		]
	}
];
