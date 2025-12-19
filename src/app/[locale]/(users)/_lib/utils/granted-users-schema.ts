import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {getFieldTranslation, getDataTranslation} from '@bloovo/web-core/utils';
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
	delegationToDate,
	delegationFromDate
}: {
	t: ITranslateFunction;
	delegationToDate?: Date;
	delegationFromDate?: Date;
}): InputSchema => {
	return {
		name: 'delegation_from',
		inputType: INPUT_TYPE.DATE_PICKER,
		label: t('granted_users.from'),
		validations: [{rule: 'required'}],
		minDate: new Date(),
		maxDate: delegationToDate,
		defaultValue: delegationFromDate,
		placeholder: t('core.select')
	};
};

export const getGrantedUsersDelegationToSchema = ({
	t,
	delegationFromDate,
	disabled
}: {
	t: ITranslateFunction;
	delegationFromDate?: Date;
	disabled: boolean;
}): InputSchema => {
	return {
		name: 'delegation_to',
		inputType: INPUT_TYPE.DATE_PICKER,
		label: t('granted_users.to'),
		validations: disabled ? [] : [{rule: 'required'}],
		minDate: delegationFromDate || new Date(),
		placeholder: t('core.select'),
		disabled
	};
};
