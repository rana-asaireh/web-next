import {PASSWORD_ACCEPTANCE_LIST, PASSWORD_REGEX_PATTERN} from '@auth/_lib/constants/constants';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export const getChangePasswordSchema = ({
	t,
	tValidation
}: {
	t: ITranslateFunction;
	tValidation: ITranslateFunction;
}): InputSchema[] => {
	const currentPasswordLabel = t('current_password_v1');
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
					message: `${currentPasswordLabel} ${tValidation('is_required')}`
				},
				{
					rule: 'min',
					value: 8,
					message: `${currentPasswordLabel} ${tValidation('should_be_at_least_characters', {value: 8})}`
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
					message: `${newPasswordLabel} ${tValidation('is_required')}`
				},
				{
					rule: 'min',
					value: 8,
					message: `${newPasswordLabel} ${tValidation('should_be_at_least_characters', {value: 8})}`
				},
				{
					rule: 'regex',
					value: PASSWORD_REGEX_PATTERN,
					message: tValidation('password_strength_validation_new')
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
					message: `${confirmPasswordLabel} ${tValidation('is_required')}`
				},
				{
					rule: 'min',
					value: 8,
					message: `${confirmPasswordLabel} ${tValidation('should_be_at_least_characters', {value: 8})}`
				},
				{
					rule: 'match',
					matchField: 'newPassword',
					message: `${confirmPasswordLabel} ${tValidation('should_match')} ${newPasswordLabel}`
				}
			]
		}
	];
};
