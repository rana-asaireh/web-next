import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import {IJbPrimaryFiltersSchema} from '@/core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {IconFileExcel, IconPlus, IconSearch} from '@tabler/icons-react';
import {USER_TYPE} from '@/core/constants/general';

export const getEmployeesSearchSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		name: 'employee_search',
		placeholder: t('search'),
		leftSection: <IconSearch stroke={1} size={20} />
	};
};

export const getExportButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbButton => {
	return {
		label: t('export'),
		variant: 'default',
		fullWidth: false,
		leftSection: <IconFileExcel stroke={2} size={20} />,
		requiredPermissions: [
			USER_PERMISSIONS.VIEW_EMPLOYEES,
			USER_PERMISSIONS.EXPORT_EMPLOYEES_REPORT
		],
		allowedUserTypes: [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]
	};
};

export const getAddNewEmployeeButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbButton => {
	return {
		label: t('add_new'),
		fullWidth: false,
		leftSection: <IconPlus stroke={2} size={20} />,
		requiredPermissions: [
			USER_PERMISSIONS.VIEW_EMPLOYEES,
			USER_PERMISSIONS.ADD_EMPLOYEES
		],
		allowedUserTypes: [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]
	};
};

export const getEmployeesFilterSchema = (): IJbPrimaryFiltersSchema[] => {
	return [
		{
			name: 'role',
			accordianLabel: 'role',
			inputType: INPUT_TYPE.CHECKBOX,
			isFilterInput: true,
			size: 'xs',
			options: []
		}
	];
};
