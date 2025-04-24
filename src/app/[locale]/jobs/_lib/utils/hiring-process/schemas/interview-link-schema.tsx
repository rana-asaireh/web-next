import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {getValidPlatformLinkPattern} from '@/core/utils/links';

export const getInterviewLinkSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'link',
			errorFieldPrefix: 'slots.0.onlineMeeting.0',
			label: t('interview_link'),
			placeholder: t('enter'),
			columnsSpan: 6,
			validations: [
				{rule: 'required'},
				{
					rule: 'customRegex',
					message: t('interview_link_validation', {link: ''}),
					matchField: 'onlineMeeting',
					isWithValue: true,
					customMessageMethod: getValidPlatformLinkPattern
				}
			]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'passcode',
			errorFieldPrefix: 'slots.0.onlineMeeting.0',
			label: t('interview_password'),
			placeholder: t('enter'),
			columnsSpan: 6,
			validations: [{rule: 'required'}]
		}
	];
};
