import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {VALIDATION_RULES} from '@/core/constants/validations.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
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
