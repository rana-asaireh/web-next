import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import GoogleSvg from '@public/svg/google-meet.svg';
import ZoomSvg from '@public/svg/zoom-meet.svg';
import TeamsSvg from '@public/svg/microsoft-teams.svg';
import WebexLogo from '@public/images/logos/webex-logo.png';
import {Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import Image from 'next/image';

export const getInterviewPlatformsSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.RADIO,
			name: 'onlineMeeting',
			errorFieldPrefix: 'slots.0',
			label: t('interview_platform'),
			direction: 'row',
			type: 'radioCard',
			options: [
				{
					id: 'google_meet',
					label: (
						<Image
							src={GoogleSvg}
							alt="My Icon"
							height={40}
							width={50}
						/>
					),
					value: 'google_meet'
				},
				{
					id: 'microsoft_teams',
					label: (
						<Image
							src={TeamsSvg}
							alt="My Icon"
							height={40}
							width={50}
						/>
					),
					value: 'microsoft_teams'
				},
				{
					id: 'zoom',
					label: (
						<Image
							src={ZoomSvg}
							alt="My Icon"
							height={40}
							width={50}
						/>
					),
					value: 'zoom'
				},
				{
					id: 'webex',
					label: (
						<Image
							src={WebexLogo}
							alt="My Icon"
							height={40}
							width={50}
						/>
					),
					value: 'webex'
				},
				{
					id: 'other',
					label: (
						<Text w={80} ta="center" c={LAYOUT_COLORS.HEADING}>
							{t('other')}
						</Text>
					),
					value: 'other'
				}
			],
			validations: [
				{rule: 'required'},
				{
					rule: 'dependentFieldRequired',
					message: t('required_validation'),
					matchField: 'link'
				}
			]
		}
	];
};
