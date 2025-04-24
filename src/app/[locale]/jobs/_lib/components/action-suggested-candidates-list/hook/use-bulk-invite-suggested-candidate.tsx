import {useEffect, useState} from 'react';
import {useWatch} from 'react-hook-form';
import {IBulkInviteCandidatesToJob} from '@jobs/_lib/models/invite-candidates-to-job.interface';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {Errors} from '@core/models/error.class';
import useError from '@hooks/use-error';
import {showSuccessToast} from '@/core/utils/notifications';
import {useTranslations} from 'next-intl';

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
	const watchedListCheckboxCards = useWatch({
		name: 'listCheckboxCards'
	}) as string[];

	useEffect(() => {
		setCandidatesIds(watchedListCheckboxCards);
	}, [watchedListCheckboxCards]);

	const handleSubmitBulkInviteSuggestedCandidateModal = async (
		payload: IBulkInviteCandidatesToJob
	): Promise<void> => {
		resetErrors();

		try {
			await jbFetch(JOBS_API_LINKS.BULK_INVITE_CANDIDATES_TO_JOB, {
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
