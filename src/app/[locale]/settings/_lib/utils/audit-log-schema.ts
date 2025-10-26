import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	InputSchema,
	TranslationFunction,
	IKbTableHead
} from '@bloovo/web-core/ui';
import {stringArrayToKbOptions} from '@bloovo/web-core/utils';
import {AUDIT_LOG_LINKS} from '../constants/api';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

// Audit action types matching Angular constants
export const AUDIT_ACTION_TYPE = {
	CREATE: 'CREATE',
	UPDATE: 'UPDATE',
	DELETE: 'DELETE',
	RESTORE: 'RESTORE',
	EXPORT: 'EXPORT'
};
export const getAuditLogSearchSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		name: 'term',
		placeholder: t('search')
	};
};

export const getAuditLogFilterSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			name: 'module',
			filterConfig: {
				accordianLabel: 'module',
				isFilterInput: true
			},
			SWRConfig,
			inputType: INPUT_TYPE.DROPDOWN,
			dropdownConfig: {
				api: AUDIT_LOG_LINKS.GET_AUDIT_MODULES
			},
			options: ({data}) => {
				const items = (Array.isArray(data) ? data : []).map(String);

				return stringArrayToKbOptions({values: items});
			}
		},
		{
			name: 'date_from',
			filterConfig: {
				accordianLabel: 'date_from',
				isFilterInput: true
			},
			inputType: INPUT_TYPE.DATE_PICKER,
			isFilterInput: true,
			outputDateFormatPattern: 'YYYY-MM-DD'
		},
		{
			name: 'date_to',
			filterConfig: {
				accordianLabel: 'date_to',
				isFilterInput: true
			},
			inputType: INPUT_TYPE.DATE_PICKER,
			isFilterInput: true,
			outputDateFormatPattern: 'YYYY-MM-DD'
		},
		{
			name: 'action_type',
			filterConfig: {
				accordianLabel: 'action_type',
				isFilterInput: true
			},
			inputType: INPUT_TYPE.CHECKBOX,
			isFilterInput: true,
			size: 'xs',
			multiple: true,
			options: Object.values(AUDIT_ACTION_TYPE).map(
				(actionType: string) => ({
					id: actionType,
					label: t(actionType),
					value: actionType
				})
			)
		}
	];
};

export const getAuditLogTableHeaderSchema = ({
	t
}: {
	t: TranslationFunction;
}): IKbTableHead => {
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
