import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {
	PASSWORD_ACCEPTANCE_LIST,
	PASSWORD_REGEX_PATTERN
} from '@auth/_lib/constants/constants';

// Define the input schema generator function with translations
export const getEmployerRegisterInputsSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			label: t('company_name'),
			name: 'companyName',
			placeholder: t('enter_company_name'),
			validations: [
				{
					rule: 'required'
				}
			]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			label: t('email'),
			name: 'email',
			placeholder: t('enter_company_email_id'),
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
			placeholder: t('enter_password'),
			passwordAcceptanceList: PASSWORD_ACCEPTANCE_LIST,
			validations: [
				{
					rule: 'required'
				},
				{
					rule: 'min',
					value: 8
				},
				{
					rule: 'regex',
					value: PASSWORD_REGEX_PATTERN
				}
			]
		},
		{
			inputType: INPUT_TYPE.PASSWORD,
			label: t('confirm_password'),
			name: 'confirmPassword',
			placeholder: t('confirm_your_password'),
			validations: [
				{
					rule: 'required'
				},
				{
					rule: 'match',
					matchField: 'password',
					message: t('passwords_must_match')
				}
			]
		}
	];
};
