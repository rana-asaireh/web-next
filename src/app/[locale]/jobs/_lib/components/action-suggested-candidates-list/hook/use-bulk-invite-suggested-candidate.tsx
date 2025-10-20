import {useEffect, useState} from 'react';
import {useForm, useWatch} from 'react-hook-form';
import {IBulkInviteCandidatesToJob} from '@jobs/_lib/models/invite-candidates-to-job.interface';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';

const useBulkInviteSuggestedCandidate = (): {
	openedBulkInviteSuggestedCandidateModal: boolean;
	setOpenedBulkInviteSuggestedCandidateModal: (opened: boolean) => void;
	handleSubmitBulkInviteSuggestedCandidateModal: (
		payload: IBulkInviteCandidatesToJob
	) => Promise<void>;
	candidatesIds: string[];
	setCandidatesIds: (candidatesIds: string[]) => void;
	error: Errors | null;
} => {
	const t = useTranslations('search');

	const [
		openedBulkInviteSuggestedCandidateModal,
		setOpenedBulkInviteSuggestedCandidateModal
	] = useState(false);
	const [candidatesIds, setCandidatesIds] = useState<string[]>([]);
	const {error, setErrors, resetErrors} = useError();
	const {control} = useForm();
	const watchedListCheckboxCards = useWatch({
		name: 'listCheckboxCards',
		control
	}) as string[];

	useEffect(() => {
		setCandidatesIds(watchedListCheckboxCards);
	}, [watchedListCheckboxCards]);

	const handleSubmitBulkInviteSuggestedCandidateModal = async (
		payload: IBulkInviteCandidatesToJob
	): Promise<void> => {
		resetErrors();

		try {
			await kbFetch(JOBS_API_LINKS.BULK_INVITE_CANDIDATES_TO_JOB, {
				method: 'POST',
				payload
			});
			setOpenedBulkInviteSuggestedCandidateModal(false);
			showSuccessToast({
				title: t('candidates_success_title'),
				message: t('candidates_success_message'),
				t
			});
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	const handleResetOpenedBulkInviteCandidatesSearchModal = (
		opened: boolean
	) => {
		setOpenedBulkInviteSuggestedCandidateModal(opened);
		if (!opened) {
			resetErrors();
		}
	};

	return {
		error,
		candidatesIds,
		setCandidatesIds,
		openedBulkInviteSuggestedCandidateModal,
		setOpenedBulkInviteSuggestedCandidateModal:
			handleResetOpenedBulkInviteCandidatesSearchModal,
		handleSubmitBulkInviteSuggestedCandidateModal
	};
};

export default useBulkInviteSuggestedCandidate;
