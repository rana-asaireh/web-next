import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const getForgetPasswordInputSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		label: t('email_login'),
		name: 'email',
		placeholder: t('enter_your_email'),
		validations: [
			{
				rule: 'required'
			},
			{rule: 'email'}
		]
	};
};
