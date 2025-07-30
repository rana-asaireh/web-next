import {
	PASSWORD_REGEX_PATTERN,
	PASSWORD_ACCEPTANCE_LIST
} from '@auth/_lib/constants/constants';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';

export const getChangePasswordInputSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.PASSWORD,
			name: 'password',
			label: t('new_password'),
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
			],
			passwordAcceptanceList: PASSWORD_ACCEPTANCE_LIST
		},
		{
			inputType: INPUT_TYPE.PASSWORD,
			name: 'confirmPassword',
			label: t('confirm_new_password'),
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
