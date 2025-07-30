import {INPUT_TYPE, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {FEEDBACK_MAX_LENGTH} from '@jobs/_lib/constants/hiring-process';

export const getRatingFormSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'comment',
		inputType: INPUT_TYPE.TEXT_AREA,
		placeholder: t('write_your_review'),
		minRows: 5,
		validations: [
			{rule: 'required'},
			{
				rule: VALIDATION_RULES.MAX,
				value: FEEDBACK_MAX_LENGTH,
				message: t('feedback_length_validation', {
					limit: FEEDBACK_MAX_LENGTH
				})
			}
		]
	};
};
