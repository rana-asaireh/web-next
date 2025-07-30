import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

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
