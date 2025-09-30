import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	InputSchema,
	IKbPrimaryFiltersSchema,
	KbDropdownByApi
} from '@bloovo/web-core/ui';
import {AUDIT_LOG_LINKS} from '../constants/api';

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
		// leftSection: <IconSearch stroke={1} size={20} />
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
			name: 'module',
			accordianLabel: 'module',
			inputType: INPUT_TYPE.SELECT,
			isFilterInput: true,
			size: 'xs',
			component: KbDropdownByApi,
			fetchByApi: {api: AUDIT_LOG_LINKS.GET_AUDIT_MODULES}
		},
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
