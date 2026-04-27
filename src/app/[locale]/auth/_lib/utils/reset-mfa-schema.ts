import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const getResetMfaSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			label: t('new_code'),
			name: 'code',
			placeholder: t('enter_6_digit_code'),
			validations: [{rule: 'required'}, {rule: 'min', value: 6}, {rule: 'max', value: 6}]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			label: t('confirm_code'),
			name: 'confirmCode',
			placeholder: t('confirm_6_digit_code'),
			validations: [{rule: 'required'}, {rule: 'min', value: 6}, {rule: 'max', value: 6}]
		}
	];
};
