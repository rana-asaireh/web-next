import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	InputSchema,
	IKbButton,
	IKbPrimaryFiltersSchema
} from '@bloovo/web-core/ui';
import {IconFileExcel, IconPlus, IconSearch} from '@tabler/icons-react';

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
}): IKbButton => {
	return {
		label: t('export'),
		variant: 'default',
		fullWidth: false,
		leftSection: <IconFileExcel stroke={2} size={20} />
	};
};

export const getAddNewEmployeeButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbButton => {
	return {
		label: t('add_new'),
		fullWidth: false,
		leftSection: <IconPlus stroke={2} size={20} />
	};
};

export const getEmployeesFilterSchema = (): IKbPrimaryFiltersSchema[] => {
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
