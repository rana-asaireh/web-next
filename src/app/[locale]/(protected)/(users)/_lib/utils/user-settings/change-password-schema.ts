import {PASSWORD_ACCEPTANCE_LIST, PASSWORD_REGEX_PATTERN} from '@auth/_lib/constants/constants';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export const getChangePasswordSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	const currentPasswordLabel = t('current_password');
	const newPasswordLabel = t('new_password');
	const confirmPasswordLabel = t('confirm_new_password');

	return [
		{
			inputType: INPUT_TYPE.PASSWORD,
			label: currentPasswordLabel,
			name: 'old_password',
			placeholder: t('enter'),
			validations: [
				{
					rule: 'required',
					message: `${currentPasswordLabel} ${t('is_required')}`
				},
				{
					rule: 'min',
					value: 8,
					message: `${currentPasswordLabel} ${t('should_be_at_least_characters', {value: 8})}`
				}
			]
		},
		{
			inputType: INPUT_TYPE.PASSWORD,
			label: newPasswordLabel,
			name: 'password',
			placeholder: t('enter'),
			passwordAcceptanceList: PASSWORD_ACCEPTANCE_LIST,
			validations: [
				{
					rule: 'required',
					message: `${newPasswordLabel} ${t('is_required')}`
				},
				{
					rule: 'min',
					value: 8,
					message: `${newPasswordLabel} ${t('should_be_at_least_characters', {value: 8})}`
				},
				{
					rule: 'regex',
					value: PASSWORD_REGEX_PATTERN,
					message: t('password_strength_validation_new')
				},
				{
					rule: 'notMatch',
					matchField: 'old_password',
					message: t('new_password_must_be_different_current_password')
				}
			]
		},
		{
			inputType: INPUT_TYPE.PASSWORD,
			label: confirmPasswordLabel,
			placeholder: t('enter'),
			name: 'confirmation_password',
			validations: [
				{
					rule: 'required',
					message: `${confirmPasswordLabel} ${t('is_required')}`
				},
				{
					rule: 'min',
					value: 8,
					message: `${confirmPasswordLabel} ${t('should_be_at_least_characters', {value: 8})}`
				},
				{
					rule: 'match',
					matchField: 'password',
					message: `${confirmPasswordLabel} ${t('should_match')} ${newPasswordLabel}`
				}
			]
		}
	];
};
