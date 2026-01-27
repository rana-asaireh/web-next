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
			name: 'currentPassword',
			placeholder: t('enter'),
			// Validation order: 'required' must be first so it shows when field is touched and empty
			validations: [
				{
					rule: 'required',
					message: `${currentPasswordLabel} is required`
				},
				{
					rule: 'min',
					value: 8,
					message: `${currentPasswordLabel} must be at least 8 characters`
				}
			]
		},
		{
			inputType: INPUT_TYPE.PASSWORD,
			label: newPasswordLabel,
			name: 'newPassword',
			placeholder: t('enter'),
			passwordAcceptanceList: PASSWORD_ACCEPTANCE_LIST,
			// Validation order: 'required' must be first so it shows when field is touched and empty
			// Note: 'min' validation is applied after 'required' to ensure required shows first when empty
			validations: [
				{
					rule: 'required',
					message: `${newPasswordLabel} is required`
				},
				{
					rule: 'min',
					value: 8,
					message: `${newPasswordLabel} must be at least 8 characters`
				},
				{
					rule: 'regex',
					value: PASSWORD_REGEX_PATTERN,
					message: `${newPasswordLabel} does not match the required pattern`
				},
				{
					rule: 'notMatch',
					matchField: 'currentPassword',
					message: t('new_password_must_be_different_current_password')
				}
			]
		},
		{
			inputType: INPUT_TYPE.PASSWORD,
			label: confirmPasswordLabel,
			placeholder: t('enter'),
			name: 'confirmPassword',
			// Validation order: 'required' must be first so it shows when field is touched and empty
			validations: [
				{
					rule: 'required',
					message: `${confirmPasswordLabel} is required`
				},
				{
					rule: 'min',
					value: 8,
					message: `${confirmPasswordLabel} must be at least 8 characters`
				},
				{
					rule: 'match',
					matchField: 'newPassword',
					message: `${confirmPasswordLabel} must match ${newPasswordLabel}`
				}
			]
		}
	];
};
