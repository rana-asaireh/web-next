import {useState} from 'react';
import {IInviteCandidatesToJob} from '@jobs/_lib/models/invite-candidates-to-job.interface';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {useError} from '@bloovo/web-core/hooks';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';

const useInviteCandidatesToJob = (): {
	error: Errors | null;
	openedInviteCandidatesModal: boolean;
	setOpenedInviteCandidatesModal: (opened: boolean) => void;
	handleSubmitInviteCandidates: ({
		payload,
		t
	}: {
		payload: IInviteCandidatesToJob;
		t: ITranslateFunction;
	}) => Promise<void>;
	isSubmitted: boolean;
} => {
	const [openedInviteCandidatesModal, setOpenedInviteCandidatesModal] =
		useState(false);
	const {error, setErrors, resetErrors} = useError();
	const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

	const handleSubmitInviteCandidates = async ({
		payload,
		t
	}: {
		payload: IInviteCandidatesToJob;
		t: ITranslateFunction;
	}): Promise<void> => {
		resetErrors();
		setIsSubmitted(true);
		try {
			await kbFetch(JOBS_API_LINKS.INVITE_CANDIDATES_TO_JOB, {
				method: 'POST',
				payload
			});
			setOpenedInviteCandidatesModal(false);
			showSuccessToast({
				title: t('candidate_success_title'),
				message: t('candidate_success_message'),
				t
			});
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsSubmitted(false);
		}
	};
	const handleResetOpenedInviteCandidatesModal = (opened: boolean) => {
		setOpenedInviteCandidatesModal(opened);
		if (!opened) {
			resetErrors();
		}
	};

	return {
		error,
		openedInviteCandidatesModal,
		setOpenedInviteCandidatesModal: handleResetOpenedInviteCandidatesModal,
		handleSubmitInviteCandidates,
		isSubmitted
	};
};

export default useInviteCandidatesToJob;
