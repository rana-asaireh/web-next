import HiringProcessActionStage from '@jobs/_lib/components/hiring-process/hiring-process-action-stage/hiring-process-action-stage';
import {Box, Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IInterviewPrimaryAction} from '@jobs/_lib/components/hiring-process/models/interview.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbButton} from '@bloovo/web-core/ui';

const InterviewPrimaryActions = ({
	handleShowHistory,
	handleCancel,
	handleInterviewRescheduleRequest,
	interviewHistory,
	showHistoryList,
	rescheduleMode,
	disabled = false,
	submitLoading = false
}: IInterviewPrimaryAction): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const hasInterviewHistory = !!interviewHistory?.length;
	const canInviteCandidate =
		(!showHistoryList && rescheduleMode) || !hasInterviewHistory;
	const isActiveInterviewNotAccepted =
		hasInterviewHistory && interviewHistory[0]?.status !== 'ACCEPTED';

	const hasRescheduleCandidate =
		hasInterviewHistory && !rescheduleMode && isActiveInterviewNotAccepted;

	return (
		<>
			<Flex align="center" justify="end" direction="row" gap="sm">
				<HiringProcessActionStage disabled={disabled}>
					<Flex
						gap="sm"
						direction={{base: 'column', lg: 'row'}}
						mb={{base: 'xs', md: 0}}
					>
						{hasInterviewHistory && !showHistoryList && (
							<Box>
								<KbButton
									schema={{
										variant: 'linkOutline',
										label: t('interview_history')
									}}
									onClick={handleShowHistory}
								/>
							</Box>
						)}

						{!disabled && (
							<>
								{hasRescheduleCandidate && (
									<KbProtectedButton
										requiredPermissions={[
											USER_PERMISSIONS.RE_SCHEDULE_INTERVIEWS
										]}
										allowedUserTypes={[USER_TYPE.EMPLOYER]}
									>
										<KbButton
											schema={{
												variant: 'linkOutline',
												label: t('reschedule_request')
											}}
											onClick={
												handleInterviewRescheduleRequest
											}
										/>
									</KbProtectedButton>
								)}
								{(showHistoryList || rescheduleMode) && (
									<Box>
										<KbButton
											schema={{
												variant: 'linkOutline',
												label: rescheduleMode
													? t('cancel_reschedule')
													: t('cancel')
											}}
											onClick={handleCancel}
										/>
									</Box>
								)}
								{canInviteCandidate && (
									<KbProtectedButton
										requiredPermissions={[
											USER_PERMISSIONS.SCHEDULE_INTERVIEWS
										]}
										allowedUserTypes={[USER_TYPE.EMPLOYER]}
									>
										<KbButton
											schema={{
												variant: 'linkOutline',
												label: t('invite_candidate'),
												type: 'submit',
												loading: submitLoading,
												disabled
											}}
										/>
									</KbProtectedButton>
								)}
							</>
						)}
					</Flex>
				</HiringProcessActionStage>
			</Flex>
		</>
	);
};

export default InterviewPrimaryActions;
