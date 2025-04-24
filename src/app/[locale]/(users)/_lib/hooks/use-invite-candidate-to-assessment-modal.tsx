import {useState} from 'react';
import {ITranslateFunction} from '@core/models/translation.interface';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {showSuccessToast} from '@core/utils/notifications';
import {Errors} from '@core/models/error.class';
import {IInviteCandidateToAssessmentModal} from '@users/_lib/models/invite-candidate-to-assessment-modal.interface';

export const useInviteCandidateToAssessmentModal =
	(): IInviteCandidateToAssessmentModal => {
		const [openInviteAssessmentModal, setOpenInviteAssessmentModal] =
			useState(false);
		const [error, setError] = useState<Errors | null>(null);
		const [isLoading, setIsLoading] = useState(false);

		const inviteToAssessment = async ({
			jobSeekerId,
			revalidateApplicantData,
			t
		}: {
			jobSeekerId: string;
			revalidateApplicantData: ({
				applicantId
			}: {
				applicantId: string;
			}) => void;
			t: ITranslateFunction;
		}): Promise<void> => {
			setIsLoading(true);
			setError(null);
			try {
				await jbFetch(
					SETTINGS_API_LINKS.ASSESSMENT_INVITATION.replace(
						'{jobseekerId}',
						jobSeekerId
					),
					{method: 'PUT'}
				);
				revalidateApplicantData({applicantId: jobSeekerId});
				showSuccessToast({
					title: t('successfully_sent'),
					message: t('your_invitation_has_been_sent_successfully')
				});
				setOpenInviteAssessmentModal(false);
			} catch (error) {
				setError(error as Errors);
			} finally {
				setIsLoading(false);
			}
		};

		const getModalTitle = ({
			isCandidateInvited
		}: {
			isCandidateInvited: boolean;
		}): string => {
			return !isCandidateInvited
				? 'invite_candidate'
				: 're_invite_candidate';
		};
		const getModalBodyMessage = ({
			isCandidateInvited
		}: {
			isCandidateInvited: boolean;
		}): string => {
			return !isCandidateInvited
				? 'are_you_sure_you_want_to_invite_the_candidate_to_take_the_personality_assessment'
				: 'are_you_sure_you_want_to_re_invite_the_candidate_to_take_the_personality_assessment';
		};

		return {
			openInviteAssessmentModal,
			error,
			isLoading,
			setOpenInviteAssessmentModal,
			getModalTitle,
			getModalBodyMessage,
			inviteToAssessment
		};
	};
