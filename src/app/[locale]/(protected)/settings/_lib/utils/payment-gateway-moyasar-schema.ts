import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export const getPaymentGatewayMoyasarSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.PASSWORD,
		name: 'publishable_key',
		label: t('publishable_key'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	},
	{
		inputType: INPUT_TYPE.PASSWORD,
		name: 'secret_key',
		label: t('secret_key'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	},
	{
		inputType: INPUT_TYPE.PASSWORD,
		name: 'secret_token',
		label: t('secret_token'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	}
];
