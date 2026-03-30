import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {TECHNICAL_SUPPORT_APIS} from '@system-admin/_lib/constants/apis';
import {IUserEmailDoc} from '@system-admin/_lib/models/system-admin.interface';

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
			Array.isArray(data)
				? (data as IUserEmailDoc[]).map((row) => ({
						id: row.email,
						value: row.email,
						label: row.email
					}))
				: []
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'new_email',
		label: t('new_email'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}, {rule: 'email'}]
	}
];
