import {Direction, Flex, Group, Stack, Text} from '@mantine/core';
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
import {formatDate} from '@bloovo/web-core/utils';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {DIRECTIONS} from '@bloovo/web-core/constants';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {KbLabelValuePreview} from '@bloovo/web-core/ui';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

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
				<KbLabelValuePreview
					label={`${t('creation_date')}:`}
					value={`${formatDate({
						dateString: createdAt,
						locale: locale
					})}`}
				/>
				<KbLabelValuePreview
					label={`${t('date_time')}:`}
					value={interviewDate}
				/>
				<KbLabelValuePreview
					label={`${t('duration')}:`}
					value={`${details?.duration} ${t('minutes')}`}
				/>
				{interviewType && (
					<KbLabelValuePreview
						label={`${t('interview_channel')}:`}
						value={
							isOnlineInterview
								? t('online_interview')
								: t('face_to_face_interview')
						}
					/>
				)}
				{interviewOnlineMeeting?.meetingType && (
					<KbLabelValuePreview
						label={`${t('interview_platform')}:`}
						value={interviewOnlineMeeting?.meetingType}
					/>
				)}
				{interviewOnlineMeeting?.link && (
					<KbLabelValuePreview label={`${t('interview_link')}:`}>
						<Group gap="xs">
							<Text c={LAYOUT_COLORS.SUB_HEADING} fz="sm">
								{t('click_to_go_to_interview')}
							</Text>
							<Text c={LAYOUT_COLORS.SUB_HEADING} fz="sm">
								<KbLink
									href={interviewOnlineMeeting?.link}
									target="_blank"
								>
									{t('here')}
								</KbLink>
							</Text>
						</Group>
					</KbLabelValuePreview>
				)}
				{interviewOnlineMeeting?.passcode && (
					<KbLabelValuePreview
						label={`${t('interview_password')}:`}
						value={interviewOnlineMeeting?.passcode}
					/>
				)}
				{!!interviewLocation && (
					<KbLabelValuePreview label={`${t('location')}:`}>
						{(!!mapLocationLink || !!addressLocationLink) && (
							<KbLink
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
							</KbLink>
						)}
					</KbLabelValuePreview>
				)}
				{interviewStatus && (
					<KbLabelValuePreview label={`${t('interview_status')}:`}>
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
					</KbLabelValuePreview>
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
