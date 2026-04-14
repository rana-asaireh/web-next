import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbButton, InputSchema, ITranslatedEntity} from '@bloovo/web-core/ui';
import {DURATION_LIMIT, INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {getDataTranslation} from '@bloovo/web-core/utils';
import dayjs from 'dayjs';
import {
	IContactEmailFormValue,
	ISubscriptionExpiryFormValues,
	ISubscriptionExpiryPayload
} from '@system-admin/_lib/models/subscription-expiry.interface';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IRole} from '@users/_lib/models/user-data.interface';
import {IUserRolesList} from '@settings/_lib/models/user-roles.interface';

export const getSubscriptionExpiryRolesSchema = ({t, locale}: {t: ITranslateFunction; locale: string}): InputSchema => {
	return {
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'roles',
		label: t('user_role'),
		placeholder: t('select'),
		validations: [{rule: 'required'}],
		searchable: true,
		clearable: true,
		multiselect: true,
		options: ({data}) => {
			return ((data as IRole[]) || [])?.map((role) => ({
				label: getDataTranslation({
					locale,
					field: role as ITranslatedEntity,
					defaultValue: (role as IRole).name || '',
					translationName: 'name'
				}),
				value: role._id,
				id: role._id
			}));
		},
		dropdownConfig: {
			paginationCallBack: ({data}) => {
				return (data as IUserRolesList)?.docs;
			},
			api: ADMIN_USERS_APIS.GET_USERS_ROLES,
			searchTermKey: 'name'
		}
	};
};

export const getSubscriptionExpiryDateSchema = ({
	t,
	baseDate
}: {
	t: ITranslateFunction;
	baseDate?: string;
}): InputSchema[] => {
	const now = new Date();
	const date = baseDate ? (new Date(baseDate) > now ? now : new Date(baseDate)) : now;
	const todayDate = dayjs(date).toDate();
	const tomorrowDate = dayjs(date).add(1, 'day').toDate();

	return [
		{
			name: 'start_date',
			label: t('start_date'),
			placeholder: t('select'),
			inputType: INPUT_TYPE.DATE_PICKER,
			minDate: todayDate,
			columnsSpan: {lg: 6},
			validations: [
				{rule: 'required'},
				{
					rule: 'dateEarlierThan',
					message: t('field_must_be_less_than', {
						field: t('start_date'),
						value: ''
					}),
					matchField: 'end_date',
					isWithValue: true
				}
			]
		},
		{
			name: 'end_date',
			label: t('end_date'),
			placeholder: t('select'),
			inputType: INPUT_TYPE.DATE_PICKER,
			minDate: tomorrowDate,
			columnsSpan: {lg: 6},
			validations: [
				{rule: 'required'},
				{
					rule: 'dateLaterThan',
					message: t('field_must_be_more_than', {
						field: t('end_date')
					}),
					matchField: 'start_date',
					isWithValue: true
				}
			]
		},
		{
			name: 'days_after_expiry',
			inputType: INPUT_TYPE.NUMBER,
			placeholder: t('enter'),
			label: t('days_after_expiry'),
			min: 1,
			max: DURATION_LIMIT,
			validations: [{rule: 'required'}]
		}
	];
};

export const getContactEmailsSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		name: 'contact_emails',
		inputType: INPUT_TYPE.COMPOSITE,
		validations: [{rule: 'required'}],
		children: [
			{
				name: 'value',
				placeholder: t('email_id'),
				inputType: INPUT_TYPE.TEXT,
				validations: [{rule: 'required'}, {rule: 'email'}]
			}
		]
	};
};

export const getSubmitButtonSchema = ({
	submitLabel,
	disabled,
	isLoading = false
}: {
	submitLabel: string;
	disabled: boolean;
	isLoading?: boolean;
}): IKbButton => {
	return {
		label: submitLabel,
		type: 'submit',
		fullWidth: true,
		disabled,
		loading: isLoading
	};
};

export const getSubscriptionExpiryAccountManagerSchema = ({
	t
}: {
	t: ITranslateFunction;
	locale?: string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'account_manager.name',
			placeholder: t('enter'),
			label: t('name'),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'account_manager.email',
			placeholder: t('enter'),
			label: t('email_id'),
			validations: [{rule: 'required'}, {rule: 'email'}]
		},
		{
			inputType: INPUT_TYPE.PHONE,
			label: t('phone_number'),
			name: 'account_manager.phone',
			validations: [{rule: 'required'}]
		}
	];
};

export const createContactEmailField = (value = ''): IContactEmailFormValue => ({value});
export const buildContactEmailFields = (
	emails?: ISubscriptionExpiryPayload['contact_emails']
): ISubscriptionExpiryFormValues['contact_emails'] => {
	return emails?.length ? emails.map((email) => createContactEmailField(email)) : [createContactEmailField()];
};
