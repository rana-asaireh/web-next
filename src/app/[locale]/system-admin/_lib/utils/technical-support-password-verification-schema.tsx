import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';

export const getTechnicalSupportDeletePasswordSchema = ({t}: {t: (key: string) => string}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.PASSWORD,
		name: 'password',
		label: t('password'),
		placeholder: t('enter_your_password'),
		validations: [
			{rule: 'required'},
			{
				rule: 'min',
				value: 8,
				message: t('at_least_8_length')
			}
		]
	}
];
