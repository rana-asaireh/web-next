import {InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const getMfaVerificationSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'multi_factor_authentication_code',
			label: t('multi_factor_authentication_code'),
			placeholder: t('multi_factor_authentication_code_placeholder'),
			validations: [
				{
					rule: 'required'
				}
			]
		}
	];
};
