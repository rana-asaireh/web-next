import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {InputSchema} from '@/core/ui/components/models/input-base.type';

export const getInterviewChannelsSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.RADIO,
			name: 'interviewType',
			errorFieldPrefix: 'slots.0',
			label: t('interview_channel'),
			direction: 'row',
			options: [
				{id: 'online', label: t('online_interview'), value: 'online'},
				{
					id: 'face_to_face',
					label: t('face_to_face_interview'),
					value: 'face_to_face'
				}
			],
			validations: [
				{
					rule: 'required'
				}
			]
		}
	];
};
