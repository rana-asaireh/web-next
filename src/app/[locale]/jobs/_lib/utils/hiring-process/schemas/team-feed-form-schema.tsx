import {INPUT_TYPE, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {FEEDBACK_MAX_LENGTH} from '@jobs/_lib/constants/hiring-process';

export const getTeamFeedFormSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'feedback',
		inputType: INPUT_TYPE.TEXT_AREA,
		label: t('add_feedback'),
		placeholder: t('enter_your_feedback'),
		minRows: 5,
		validations: [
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
