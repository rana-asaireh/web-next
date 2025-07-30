import React, {ReactNode} from 'react';
import {infoColorsArray, LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {Paper, Stack, Text, ThemeIcon} from '@mantine/core';
import {IconBrain} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {
	getDescriptionText,
	getDownloadReportButtonSchema,
	getInviteButtonSchema
} from '@users/_lib/utils/personality-assessment';
import {useApplicantData} from '@users/_lib/hooks/use-applicant-data';
import {useParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IJobApplication} from '@jobs/_lib/models/job-applications';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {getStatus} from '@users/_lib/utils/assessment-status';
import {useInviteCandidateToAssessmentModal} from '@users/_lib/hooks/use-invite-candidate-to-assessment-modal';
import {KbButton, KbModal, KbError} from '@bloovo/web-core/ui';
import {USER_TYPE} from '../../../models/user.enum';

const MiniPersonalityAssessmentInviteCard = (): ReactNode => {
	const params = useParams();
	const applicationId = params?.['application-id'] as string;
	const {data} = useKbFetch<IJobApplication>({
		url: `${JOBS_API_LINKS.GET_JOB_APPLICATION_BY_ID}`.replace(
			'{id}',
			applicationId
		),
		shouldHitApi: !!applicationId
	});

	const jobseeker = data?.jobseeker;
	const jobSeekerId = jobseeker?._id as string;
	const {applicantData, revalidateApplicantData} = useApplicantData({
		applicantId: jobSeekerId,
		jobseeker
	});

	const t = useTranslations('jobs');
	const {isInvited, isSubmitted} = getStatus({
		status: applicantData?.data?.assessmentStatus
	});

	const inviteButtonSchema = getInviteButtonSchema({
		isCandidateInvited: isInvited,
		t
	});
	const downloadReportButtonSchema = getDownloadReportButtonSchema({t});
	const description = getDescriptionText({isCandidateInvited: isInvited});
	const {
		openInviteAssessmentModal,
		setOpenInviteAssessmentModal,
		getModalBodyMessage,
		getModalTitle,
		error,
		inviteToAssessment,
		isLoading
	} = useInviteCandidateToAssessmentModal();

	return (
		<>
			{!isSubmitted && (
				<Paper w="100%" mih="156px" bg={infoColorsArray[0]}>
					<Stack justify="center" align="center" mih="156px" gap="xs">
						<ThemeIcon variant="subtle">
							<IconBrain />
						</ThemeIcon>
						<Text
							c={LAYOUT_COLORS.SUB_HEADING}
							ta="center"
							className="white-space-pre-line"
						>
							{t(description)}
						</Text>
						<KbButton
							schema={inviteButtonSchema}
							onClick={() => setOpenInviteAssessmentModal(true)}
						></KbButton>
					</Stack>
				</Paper>
			)}
			{isSubmitted && <KbButton schema={downloadReportButtonSchema} />}
			<KbModal
				modalSchema={{
					size: 'sm',
					growSubmitButtons: true,
					submitLabel: t('submit_assessment'),
					closeLabel: t('cancel'),
					title: t(getModalTitle({isCandidateInvited: isInvited}))
				}}
				isModalFooterDisabled={isLoading}
				opened={openInviteAssessmentModal}
				setOpened={setOpenInviteAssessmentModal}
				onSubmitClick={() =>
					inviteToAssessment({
						jobSeekerId,
						revalidateApplicantData,
						t
					})
				}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
			>
				<>
					<Text>
						{t(
							getModalBodyMessage({isCandidateInvited: isInvited})
						)}
					</Text>
					{error && (
						<KbError hideTryAgainButton={true}>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error?.message}
							</Text>
						</KbError>
					)}
				</>
			</KbModal>
		</>
	);
};

export default MiniPersonalityAssessmentInviteCard;
