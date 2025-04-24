import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {InputSchema} from '@/core/ui/components/models/input-base.type';

// Define the input schema generator function with translations
export const getLoginInputSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			label: t('email_login'),
			name: 'email',
			placeholder: t('enter_your_email'),
			radius: 'sm',
			size: 'md',
			validations: [
				{
					rule: 'required'
				},
				{rule: 'email'}
			]
		},
		{
			inputType: INPUT_TYPE.PASSWORD,
			label: t('password'),
			name: 'password',
			placeholder: t('enter_your_password'),
			radius: 'sm',
			size: 'md',
			validations: [
				{
					rule: 'required'
				},
				{
					rule: 'min',
					value: 8,
					message: t('at_least_8_length')
				}
			]
		},
		{
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'remember',
			columnsSpan: 6,
			size: 'sm',
			radius: 'xs',
			options: [{id: 'remember', label: t('remember'), value: 'remember'}]
		}
	];
};
