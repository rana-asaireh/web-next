import {InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {INPUT_TYPE} from '@bloovo/web-core/constants';

export const getWithdrawConsentSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.SWITCH,
		name: 'withdrawConsent',
		label: t('withdraw_my_consent')
	}
];
