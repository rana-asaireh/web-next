import {
	PASSWORD_ACCEPTANCE_LIST,
	PASSWORD_REGEX_PATTERN
} from '@auth/_lib/constants/constants';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export const getChangePasswordSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.PASSWORD,
			label: t('current_password'),
			name: 'currentPassword',
			placeholder: t('enter'),
			validations: [
				{
					rule: 'required'
				}
			]
		},
		{
			inputType: INPUT_TYPE.PASSWORD,
			label: t('new_password'),
			name: 'newPassword',
			placeholder: t('enter'),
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
				},
				{
					rule: 'notMatch',
					matchField: 'currentPassword',
					message: t(
						'new_password_must_be_different_current_password'
					)
				}
			]
		},
		{
			inputType: INPUT_TYPE.PASSWORD,
			label: t('confirm_new_password'),
			placeholder: t('enter'),
			name: 'confirmPassword',
			validations: [
				{
					rule: 'required'
				},
				{
					rule: 'match',
					matchField: 'newPassword',
					message: t('passwords_must_match')
				}
			]
		}
	];
};
