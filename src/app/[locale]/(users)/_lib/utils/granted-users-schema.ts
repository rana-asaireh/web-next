import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {formatDate, getFieldTranslation, getDataTranslation} from '@bloovo/web-core/utils';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {InputSchema, ITranslatedEntity} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const getGrantedUsersFilterSchema = ({locale}: {locale: string}): InputSchema[] => {
	return [
		{
			name: 'roles',
			inputType: INPUT_TYPE.DROPDOWN,
			filterConfig: {
				accordianLabel: 'role'
			},
			SWRConfig,
			dropdownConfig: {
				api: ADMIN_USERS_APIS.GET_USERS_ROLES,
				searchTermKey: 'name'
			},
			multiselect: true,
			options: ({data}: IKbOptionsCallBackParams) => {
				return (data as ITranslatedEntity[]).map(({_id, ...role}) => ({
					id: _id,
					value: _id,
					label: getFieldTranslation({field: role, locale})
				}));
			}
		},
		{
			name: 'org_structures',
			inputType: INPUT_TYPE.DROPDOWN,
			filterConfig: {
				accordianLabel: 'organization_structure'
			},
			SWRConfig,
			dropdownConfig: {
				api: ADMIN_USERS_APIS.GET_ORG_STRUCTURES,
				searchTermKey: 'search'
			},
			multiselect: true,
			options: ({data}: IKbOptionsCallBackParams) => {
				return (data as ITranslatedEntity[]).map(({_id, ...category}) => ({
					id: _id,
					value: _id,
					label: getFieldTranslation({field: category, locale})
				}));
			}
		}
	];
};

export const getGrantedUsersEditSchema = ({locale, t}: {locale: string; t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'roles',
			label: t('granted_users.delegated_roles_title'),
			validations: [{rule: 'required'}],
			placeholder: t('core.select'),
			multiselect: true,
			clearable: true,
			options: ({data}: IKbOptionsCallBackParams) => {
				return ((data as ITranslatedEntity[]) || []).map((role) => ({
					label: getDataTranslation({
						locale,
						field: role,
						defaultValue: role.name || '',
						translationName: 'name'
					}),
					value: role._id,
					id: role._id
				}));
			},
			dropdownConfig: {
				api: ADMIN_USERS_APIS.GET_USERS_ROLES,
				searchTermKey: 'name'
			}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'delegation_period_label',
			label: t('granted_users.delegation_period_label'),
			columnsSpan: 8
		},
		{
			name: 'not_specified',
			inputType: INPUT_TYPE.SWITCH,
			label: t('granted_users.not_specified'),
			columnsSpan: 4
		}
	];
};

export const getGrantedUsersDelegationFromSchema = ({
	t,
	locale,
	delegationToDate: _delegationToDate,
	delegationFromDate
}: {
	t: ITranslateFunction;
	locale: string;
	delegationToDate?: Date | string;
	delegationFromDate?: Date | string;
}): InputSchema => {
	const todayDate = new Date();
	const formattedTodayDate = formatDate({
		dateString: todayDate.toISOString(),
		locale
	});

	return {
		name: 'delegation_from',
		inputType: INPUT_TYPE.DATE_PICKER,
		label: t('granted_users.from'),
		defaultValue: delegationFromDate,
		placeholder: t('core.select'),
		validations: [
			{rule: 'required'},
			{
				rule: 'minDate',
				value: todayDate,
				message: t('granted_users.minimum_date_is_date', {
					date: formattedTodayDate
				})
			},
			{
				rule: 'dateEarlierThan',
				message: t('granted_users.field_must_be_less_than', {
					field: t('granted_users.from'),
					value: ''
				}),
				matchField: 'delegation_to',
				isWithValue: true
			}
		]
	};
};

export const getGrantedUsersDelegationToSchema = ({
	t,
	locale,
	delegationFromDate,
	disabled
}: {
	t: ITranslateFunction;
	locale: string;
	delegationFromDate?: Date | string;
	disabled: boolean;
}): InputSchema => {
	const minDateValue = delegationFromDate || new Date();
	const minDate = minDateValue instanceof Date ? minDateValue : new Date(minDateValue);
	const formattedMinDate = formatDate({
		dateString: minDate.toISOString(),
		locale
	});

	return {
		name: 'delegation_to',
		inputType: INPUT_TYPE.DATE_PICKER,
		label: t('granted_users.to'),
		placeholder: t('core.select'),
		disabled,
		validations: disabled
			? []
			: [
				{rule: 'required'},
				{
					rule: 'minDate',
					value: minDate,
					message: t('granted_users.minimum_date_is_date', {
						date: formattedMinDate
					})
				},
				{
					rule: 'dateLaterThan',
					message: t('granted_users.field_must_be_more_than', {
						field: t('granted_users.to'),
						value: ''
					}),
					matchField: 'delegation_from',
					isWithValue: true
				}
			]
	};
};
