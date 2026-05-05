import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {PASSWORD_REGEX_PATTERN} from '@auth/_lib/constants/constants';

export const getResetPasswordSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.PASSWORD,
			label: t('password'),
			name: 'password',
			placeholder: t('enter_your_password'),
			validations: [{rule: 'required'}, {rule: 'min', value: 8, message: t('at_least_8_length')}]
		},
		{
			inputType: INPUT_TYPE.PASSWORD,
			label: t('confirm_password'),
			name: 'confirmPassword',
			placeholder: t('enter_confirm_password'),
			validations: [
				{rule: 'required'},
				{rule: 'min', value: 8, message: t('at_least_8_length')},
				{
					rule: 'match',
					matchField: 'password',
					message: t('confirm_password_should_match')
				},
				{
					rule: 'regex',
					value: PASSWORD_REGEX_PATTERN,
					message: t('password_strength_validation_new')
				}
			]
		}
	];
};
