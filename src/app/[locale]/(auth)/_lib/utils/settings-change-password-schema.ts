import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {InputSchema} from '@core/ui/components/models/input-base.type';
import {
	PASSWORD_ACCEPTANCE_LIST,
	PASSWORD_REGEX_PATTERN
} from '@auth/_lib/constants/constants';
import {ITranslateFunction} from '@core/models/translation.interface';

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
