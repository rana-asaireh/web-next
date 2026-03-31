import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

/**
 * Returns the form schema for employee create/update modal
 * @param t - Translation function
 * @param isEditMode - Whether the form is in edit mode (email disabled)
 * @returns Array of InputSchema for form
 */
export const getEmployeeFormSchema = ({
	t,
	isEditMode = false
}: {
	t: ITranslateFunction;
	isEditMode?: boolean;
}): InputSchema[] => [
	{
		name: 'first_name',
		inputType: INPUT_TYPE.TEXT,
		label: t('first_name'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	},
	{
		name: 'last_name',
		inputType: INPUT_TYPE.TEXT,
		label: t('last_name'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	},
	{
		name: 'email',
		inputType: INPUT_TYPE.TEXT,
		label: t('email_id'),
		placeholder: t('enter'),
		disabled: isEditMode,
		validations: [{rule: 'required'}, {rule: 'email'}]
	},
	{
		name: 'phone_number',
		inputType: INPUT_TYPE.PHONE,
		label: t('phone_number'),
		placeholder: t('enter')
	}
];
