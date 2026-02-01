import {InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {INPUT_TYPE} from '@bloovo/web-core/constants';

export const getPasswordVerificationSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.PASSWORD,
		label: t('enter_your_password_to_confirm'),
		name: 'password',
		placeholder: t('password_placeholder'),
		validations: [
			{
				rule: 'required',
				message: ''
			}
		]
	}
];
