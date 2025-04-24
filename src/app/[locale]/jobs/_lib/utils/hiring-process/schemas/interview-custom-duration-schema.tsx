import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {InputSchema} from '@/core/ui/components/models/input-base.type';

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
