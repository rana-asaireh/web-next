import {INPUT_TYPE, PRIMARY_FILTER_ACTIONS} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, IKbTableHead} from '@bloovo/web-core/ui';
import {stringArrayToKbOptions} from '@bloovo/web-core/utils';
import {AUDIT_LOG_API_LINKS} from '@settings/_lib/constants/api';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IUserGroupAdmin} from '@users/_lib/models/users-group/users-group.interface';
import {STANDARD_DATE_FORMAT} from '@core-adapter/_lib/constant/general';

// Audit action types matching Angular constants
export const AUDIT_ACTION_TYPE = {
	CREATE: 'CREATE',
	UPDATE: 'UPDATE',
	DELETE: 'DELETE',
	RESTORE: 'RESTORE',
	EXPORT: 'EXPORT'
};

export const getAuditLogFilterSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			name: 'created_by',
			filterConfig: {
				accordianLabel: 'created_by',
				isFilterInput: true
			},
			SWRConfig,
			inputType: INPUT_TYPE.DROPDOWN,
			dropdownConfig: {
				api: `${ADMIN_USERS_APIS.GET_USERS}?include_system_user=true`,
				searchTermKey: 'name'
			},
			options: ({data}) =>
				(Array.isArray(data) ? (data as IUserGroupAdmin[]) : []).map(({_id, full_name}: IUserGroupAdmin) => ({
					id: _id,
					value: _id,
					label: full_name
				}))
		},
		{
			name: 'module',
			filterConfig: {
				accordianLabel: 'module',
				isFilterInput: true
			},
			SWRConfig,
			inputType: INPUT_TYPE.DROPDOWN,
			dropdownConfig: {
				api: AUDIT_LOG_API_LINKS.GET_AUDIT_MODULES
			},
			options: ({data}) => {
				return stringArrayToKbOptions({values: data as string[]});
			}
		},
		{
			name: 'date_from',
			filterConfig: {
				accordianLabel: 'date_from',
				isFilterInput: true,
				actions: [
					{
						name: PRIMARY_FILTER_ACTIONS.SET_MAX_DATE,
						params: {affectingField: 'date_to'}
					}
				]
			},
			inputType: INPUT_TYPE.DATE_PICKER,
			isFilterInput: true,
			outputDateFormatPattern: STANDARD_DATE_FORMAT,
			placeholder: t('select_placeholder'),
			maxDate: new Date()
		},
		{
			name: 'date_to',
			filterConfig: {
				accordianLabel: 'date_to',
				isFilterInput: true,
				actions: [
					{
						name: PRIMARY_FILTER_ACTIONS.SET_MIN_DATE,
						params: {affectingField: 'date_from'}
					}
				]
			},
			inputType: INPUT_TYPE.DATE_PICKER,
			isFilterInput: true,
			outputDateFormatPattern: STANDARD_DATE_FORMAT,
			placeholder: t('select_placeholder'),
			maxDate: new Date()
		},
		{
			name: 'action_type',
			filterConfig: {
				accordianLabel: 'action_type',
				isFilterInput: true
			},
			inputType: INPUT_TYPE.CHECKBOX,
			isFilterInput: true,
			size: 'sm',
			radius: 'sm',
			multiple: true,
			options: Object.values(AUDIT_ACTION_TYPE).map((actionType: string) => ({
				id: actionType,
				label: t(actionType),
				value: actionType
			}))
		}
	];
};

export const getSecurityAuditLogFilterSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			name: 'date_from',
			filterConfig: {
				accordianLabel: 'date_from',
				isFilterInput: true,
				actions: [
					{
						name: PRIMARY_FILTER_ACTIONS.SET_MAX_DATE,
						params: {affectingField: 'date_to'}
					}
				]
			},
			inputType: INPUT_TYPE.DATE_PICKER,
			isFilterInput: true,
			outputDateFormatPattern: STANDARD_DATE_FORMAT,
			placeholder: t('select_placeholder'),
			maxDate: new Date()
		},
		{
			name: 'date_to',
			filterConfig: {
				accordianLabel: 'date_to',
				isFilterInput: true,
				actions: [
					{
						name: PRIMARY_FILTER_ACTIONS.SET_MIN_DATE,
						params: {affectingField: 'date_from'}
					}
				]
			},
			inputType: INPUT_TYPE.DATE_PICKER,
			isFilterInput: true,
			outputDateFormatPattern: STANDARD_DATE_FORMAT,
			placeholder: t('select_placeholder'),
			maxDate: new Date()
		}
	];
};

export const getAuditLogTableHeaderSchema = ({t}: {t: ITranslateFunction}): IKbTableHead => {
	return [
		{key: 'date_time', value: t('date_and_time')},
		{key: 'user_type', value: t('user_type')},
		{key: 'user_name', value: t('user_name')},
		{key: 'email', value: t('email_user')},
		{key: 'ip_address', value: t('ip_address')},
		{key: 'action_type', value: t('action_type')},
		{key: 'module', value: t('module')},
		{key: 'changes', value: t('changes')}
	];
};

export const getSecurityAuditLogTableHeaderSchema = ({t}: {t: ITranslateFunction}): IKbTableHead => {
	return [
		{key: 'date_time', value: t('date_and_time')},
		{key: 'user_email', value: t('email_user')},
		{key: 'action_type', value: t('action_type')},
		{key: 'ip_address', value: t('ip_address')},
		{key: 'login_count', value: t('login_count')},
		{key: 'last_login_date', value: t('last_login_date')},
		{key: 'mfa_status', value: t('mfa_status')},
		{key: 'changes_summary', value: t('changes_summary')},
		{key: 'changes', value: t('changes')}
	];
};
