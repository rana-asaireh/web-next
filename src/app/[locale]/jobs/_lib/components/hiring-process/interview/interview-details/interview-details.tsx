import JbLabelValuePreview from '@/core/ui/components/jb-label-value-preview/jb-label-value-preview';
import JbLink from '@/core/ui/components/jb-link/jb-link';
import {Flex, Group, Stack, Text} from '@mantine/core';
import {formatDate} from '@/core/utils/time';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {HIRING_PROCESS_STATUS} from '@jobs/_lib/constants/hiring-process';
import {useTranslations} from 'next-intl';
import {
	getInterviewAddress,
	getInterviewStatus,
	getInterviewStatusColor
} from '@jobs/_lib/utils/hiring-process/interview';
import useInterviewDetails from '../hooks/use-interview-details';
import {
	IInterviewAddress,
	IInterviewHistoryDoc,
	IInterviewLocation
} from '@jobs/_lib/models/hiring-process/interview.interface';
import {LanguagesAbbreviations} from '@/core/models/translation.interface';
import {DIRECTIONS} from '@/core/constants/general';
import {Direction} from '@/core/ui/components/models/input-base.type';

const InterviewDetails = ({
	interview
}: {
	interview: IInterviewHistoryDoc;
}): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const {details, active, createdAt, status} = interview;
	const {
		locale,
		interviewType,
		isOnlineInterview,
		rejectionReason,
		interviewLocation,
		addressLocation,
		addressLocationLink,
		mapLocationLink,
		interviewOnlineMeeting,
		interviewDate
	} = useInterviewDetails({interview});

	const interviewStatus = getInterviewStatus({
		status: status.toLocaleLowerCase(),
		t
	});

	return (
		<Flex justify="space-between">
			<Stack gap="md">
				<JbLabelValuePreview
					label={`${t('creation_date')}:`}
					value={`${formatDate({
						dateString: createdAt,
						locale: locale
					})}`}
				/>
				<JbLabelValuePreview
					label={`${t('date_time')}:`}
					value={interviewDate}
				/>
				<JbLabelValuePreview
					label={`${t('duration')}:`}
					value={`${details?.duration} ${t('minutes')}`}
				/>
				{interviewType && (
					<JbLabelValuePreview
						label={`${t('interview_channel')}:`}
						value={
							isOnlineInterview
								? t('online_interview')
								: t('face_to_face_interview')
						}
					/>
				)}
				{interviewOnlineMeeting?.meetingType && (
					<JbLabelValuePreview
						label={`${t('interview_platform')}:`}
						value={interviewOnlineMeeting?.meetingType}
					/>
				)}
				{interviewOnlineMeeting?.link && (
					<JbLabelValuePreview label={`${t('interview_link')}:`}>
						<Group gap="xs">
							<Text c={LAYOUT_COLORS.SUB_HEADING} fz="sm">
								{t('click_to_go_to_interview')}
							</Text>
							<Text c={LAYOUT_COLORS.SUB_HEADING} fz="sm">
								<JbLink
									href={interviewOnlineMeeting?.link}
									target="_blank"
								>
									{t('here')}
								</JbLink>
							</Text>
						</Group>
					</JbLabelValuePreview>
				)}
				{interviewOnlineMeeting?.passcode && (
					<JbLabelValuePreview
						label={`${t('interview_password')}:`}
						value={interviewOnlineMeeting?.passcode}
					/>
				)}
				{!!interviewLocation && (
					<JbLabelValuePreview label={`${t('location')}:`}>
						{(!!mapLocationLink || !!addressLocationLink) && (
							<JbLink
								href={
									(addressLocation
										? addressLocationLink
										: mapLocationLink) || ''
								}
								target="_blank"
								direction={
									addressLocation
										? undefined
										: (DIRECTIONS.LTR as Direction)
								}
							>
								{addressLocation
									? getInterviewAddress({
										address: (
												interviewLocation as IInterviewLocation
											)?.address as IInterviewAddress,
										locale: locale as LanguagesAbbreviations
									})
									: mapLocationLink}
							</JbLink>
						)}
					</JbLabelValuePreview>
				)}
				{interviewStatus && (
					<JbLabelValuePreview label={`${t('interview_status')}:`}>
						<Text
							fz="sm"
							fw={500}
							c={getInterviewStatusColor({
								status: status.toLowerCase()
							})}
						>
							{interviewStatus}
						</Text>
						{status.toLowerCase() ===
							HIRING_PROCESS_STATUS.REJECTED && (
							<Text c={LAYOUT_COLORS.SUB_HEADING} fz="sm">
								{rejectionReason}
							</Text>
						)}
					</JbLabelValuePreview>
				)}
			</Stack>

			<Text
				fz="sm"
				fw={600}
				c={
					active
						? LAYOUT_COLORS.SUCCESS_COLOR
						: LAYOUT_COLORS.DANGER_COLOR
				}
			>
				{active ? t('active') : t('in_active')}
			</Text>
		</Flex>
	);
};

export default InterviewDetails;
