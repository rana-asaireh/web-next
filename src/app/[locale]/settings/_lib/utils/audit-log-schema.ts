import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	InputSchema,
	IKbPrimaryFiltersSchema,
	TranslationFunction,
	IKbTableHead
} from '@bloovo/web-core/ui';

// Audit action types matching Angular constants
export const AUDIT_ACTION_TYPE = {
	CREATE: 'CREATE',
	UPDATE: 'UPDATE',
	DELETE: 'DELETE',
	RESTORE: 'RESTORE',
	EXPORT: 'EXPORT'
};

// Audit module options will be fetched dynamically from API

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
	isSecurity = false,
	t
}: {
	isSecurity?: boolean;
	t: ITranslateFunction;
}): IKbPrimaryFiltersSchema[] => {
	const baseFilters: IKbPrimaryFiltersSchema[] = [
		{
			name: 'date_from',
			accordianLabel: 'date_from',
			inputType: INPUT_TYPE.DATE_PICKER,
			isFilterInput: true,
			outputFormatPattern: 'YYYY-MM-DD'
		},
		{
			name: 'date_to',
			accordianLabel: 'date_to',
			inputType: INPUT_TYPE.DATE_PICKER,
			isFilterInput: true,
			outputFormatPattern: 'YYYY-MM-DD'
		}
	];

	// Add action_type filter only if not security variant
	if (!isSecurity) {
		baseFilters.push({
			name: 'action_type',
			accordianLabel: 'action_type',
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
		});
	}

	return baseFilters;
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

export const getSecurityAuditLogTableHeaderSchema = ({
	t
}: {
	t: TranslationFunction;
}): IKbTableHead => {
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
