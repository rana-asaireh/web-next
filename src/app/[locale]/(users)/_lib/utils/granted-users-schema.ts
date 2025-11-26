import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {USERS_APIS} from '../constants/apis';
import {ICategory} from '@jobs/_lib/models/stages.interface';
import {getFieldTranslation, getDataTranslation} from '@bloovo/web-core/utils';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {InputSchema, ITranslatedEntity} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {IRole} from '../models/user-data.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const getGrantedUsersFilterSchema = ({
	locale
}: {
	locale: string;
}): InputSchema[] => {
	return [
		{
			name: 'roles',
			inputType: INPUT_TYPE.DROPDOWN,
			filterConfig: {
				accordianLabel: 'role'
			},
			SWRConfig,
			dropdownConfig: {
				api: USERS_APIS.GET_USERS_ROLES
			},
			multiselect: true,
			options: ({data}: IKbOptionsCallBackParams) => {
				return (data as ICategory[]).map(({_id, ...category}) => ({
					id: _id,
					value: _id,
					label: getFieldTranslation({field: category, locale})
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
				api: USERS_APIS.GET_ORG_STRUCTURES
			},
			multiselect: true,
			options: ({data}: IKbOptionsCallBackParams) => {
				return (data as ICategory[]).map(({_id, ...category}) => ({
					id: _id,
					value: _id,
					label: getFieldTranslation({field: category, locale})
				}));
			}
		}
	];
};

export const getGrantedUsersEditSchema = ({
	locale,
	t,
	delegationFromDate,
	delegationToDate,
	isNotSpecified,
	currentDelegationFrom,
	currentDelegationTo
}: {
	locale: string;
	t: ITranslateFunction;
	delegationFromDate?: Date;
	delegationToDate?: Date;
	isNotSpecified: boolean;
	currentDelegationFrom?: Date;
	currentDelegationTo?: Date;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'roles',
			label: t('granted-users.delegated_roles_title'),
			validations: [{rule: 'required'}],
			placeholder: t('core.select'),
			multiselect: true,
			clearable: true,
			options: ({data}: IKbOptionsCallBackParams) => {
				return ((data as IRole[]) || []).map((role) => ({
					label: getDataTranslation({
						locale,
						field: role as unknown as ITranslatedEntity,
						defaultValue: role.name || '',
						translationName: 'name'
					}),
					value: role._id,
					id: role._id
				}));
			},
			dropdownConfig: {
				api: USERS_APIS.GET_USERS_ROLES
			}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'delegation_period_label',
			label: t('granted-users.delegation_period_label'),
			columnsSpan: 8
		},
		{
			name: 'not_specified',
			inputType: INPUT_TYPE.SWITCH,
			label: t('granted-users.not_specified'),
			columnsSpan: 4
		},
		{
			name: 'delegation_from',
			inputType: INPUT_TYPE.DATE_PICKER,
			label: t('granted-users.start_date'),
			validations: [{rule: 'required'}],
			minDate: delegationFromDate || new Date(),
			maxDate: currentDelegationTo,
			defaultValue: delegationFromDate,
			columnsSpan: 6,
			placeholder: t('core.select')
		},
		{
			name: 'delegation_to',
			inputType: INPUT_TYPE.DATE_PICKER,
			label: t('granted-users.end_date'),
			validations: isNotSpecified ? [] : [{rule: 'required'}],
			minDate: currentDelegationFrom || delegationFromDate,
			disabled: isNotSpecified,
			defaultValue: delegationToDate,
			columnsSpan: 6,
			placeholder: t('core.select')
		}
	];
};
