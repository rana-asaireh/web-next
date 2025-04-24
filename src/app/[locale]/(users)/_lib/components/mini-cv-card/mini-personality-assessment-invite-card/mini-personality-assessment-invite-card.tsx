import React, {ReactNode} from 'react';
import {infoColorsArray, LAYOUT_COLORS} from '@core/ui/theme/constants';
import {Paper, Stack, Text, ThemeIcon} from '@mantine/core';
import {IconBrain} from '@tabler/icons-react';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {useTranslations} from 'next-intl';
import {
	getDescriptionText,
	getDownloadReportButtonSchema,
	getInviteButtonSchema
} from '@users/_lib/utils/personality-assessment';
import {useApplicantData} from '@users/_lib/hooks/use-applicant-data';
import {useParams} from 'next/navigation';
import useJbFetch from '@hooks/use-jb-fetch';
import {IJobApplication} from '@jobs/_lib/models/job-applications';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {getStatus} from '@users/_lib/utils/assessment-status';
import JbModal from '@core/ui/components/jb-modal/jb-modal';
import {useInviteCandidateToAssessmentModal} from '@users/_lib/hooks/use-invite-candidate-to-assessment-modal';
import JbError from '@core/ui/components/jb-error/jb-error';

const MiniPersonalityAssessmentInviteCard = (): ReactNode => {
	const params = useParams();
	const applicationId = params?.['application-id'] as string;
	const {data} = useJbFetch<IJobApplication>({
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
						<JbButton
							schema={inviteButtonSchema}
							onClick={() => setOpenInviteAssessmentModal(true)}
						></JbButton>
					</Stack>
				</Paper>
			)}
			{isSubmitted && <JbButton schema={downloadReportButtonSchema} />}
			<JbModal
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
			>
				<>
					<Text>
						{t(
							getModalBodyMessage({isCandidateInvited: isInvited})
						)}
					</Text>
					{error && (
						<JbError hideTryAgainButton={true}>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error?.message}
							</Text>
						</JbError>
					)}
				</>
			</JbModal>
		</>
	);
};

export default MiniPersonalityAssessmentInviteCard;
