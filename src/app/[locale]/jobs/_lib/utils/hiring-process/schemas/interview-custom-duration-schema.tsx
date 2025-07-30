import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export const getInterviewCustomDurationSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.NUMBER,
			name: 'interview_custom_duration',
			label: t('custom_duration'),
			placeholder: t('enter'),
			columnsSpan: 6,
			min: 1,
			max: 1440, // 24 hours
			validations: [{rule: 'required'}]
		}
	];
};
