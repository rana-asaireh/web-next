import JbButton from '@/core/ui/components/jb-button/jb-button';
import HiringProcessActionStage from '@jobs/_lib/components/hiring-process/hiring-process-action-stage/hiring-process-action-stage';
import {Box, Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IInterviewPrimaryAction} from '@jobs/_lib/components/hiring-process/models/interview.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';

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
								<JbButton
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
									<JbButton
										schema={{
											variant: 'linkOutline',
											label: t('reschedule_request'),
											requiredPermissions: [
												USER_PERMISSIONS.RE_SCHEDULE_INTERVIEWS
											],
											allowedUserTypes: [
												USER_TYPE.EMPLOYER
											]
										}}
										onClick={
											handleInterviewRescheduleRequest
										}
									/>
								)}
								{(showHistoryList || rescheduleMode) && (
									<Box>
										<JbButton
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
									<JbButton
										schema={{
											variant: 'linkOutline',
											label: t('invite_candidate'),
											type: 'submit',
											loading: submitLoading,
											disabled,
											requiredPermissions: [
												USER_PERMISSIONS.SCHEDULE_INTERVIEWS
											],
											allowedUserTypes: [
												USER_TYPE.EMPLOYER
											]
										}}
									/>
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
