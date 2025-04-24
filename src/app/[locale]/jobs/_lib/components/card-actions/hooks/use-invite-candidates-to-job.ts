import {useState} from 'react';
import {IInviteCandidatesToJob} from '@jobs/_lib/models/invite-candidates-to-job.interface';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {Errors} from '@core/models/error.class';
import useError from '@hooks/use-error';
import {showSuccessToast} from '@/core/utils/notifications';
import {ITranslateFunction} from '@/core/models/translation.interface';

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
			await jbFetch(JOBS_API_LINKS.INVITE_CANDIDATES_TO_JOB, {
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
