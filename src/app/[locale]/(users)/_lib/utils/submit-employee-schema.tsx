import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {InputSchema} from '@/core/ui/components/models/input-base.type';

export const getEmployeeDetailsSchema = ({
	t,
	isEmailDisabled = false
}: {
	t: ITranslateFunction;
	isEmailDisabled?: boolean;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'firstName',
			placeholder: t('enter'),
			label: t('first_name'),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'lastName',
			placeholder: t('enter'),
			label: t('last_name'),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'email',
			placeholder: t('enter'),
			label: t('email'),
			disabled: isEmailDisabled,
			validations: [{rule: 'required'}, {rule: 'email'}]
		},
		{
			inputType: INPUT_TYPE.PHONE,
			name: 'mobileNumber',
			label: t('phone_number'),
			validations: [{rule: 'required'}, {rule: 'phone'}]
		}
	];
};

export const getEmployeeRolesSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.CHECKBOX,
			type: 'cardCheckbox',
			name: 'roles',
			label: t('roles'),
			direction: 'row',
			checkboxSpan: {sm: 6},
			options: []
		}
	];
};

export const getEmployeePermissionsSelectAllSchema = ({
	t,
	hasSelectAllValue = false
}: {
	t: ITranslateFunction;
	hasSelectAllValue: boolean;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'select_all',
		size: 'xs',
		options: [
			{
				id: 'select_all',
				value: 'select_all',
				label: hasSelectAllValue ? t('unselect_all') : t('select_all')
			}
		]
	};
};
