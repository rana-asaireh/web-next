import {useEffect, useState} from 'react';
import {useForm, useWatch} from 'react-hook-form';
import {IBulkInviteCandidatesToJob} from '@jobs/_lib/models/invite-candidates-to-job.interface';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {useParams, useSearchParams} from 'next/navigation';
import {clearParamsFromSearchParams} from '@search/_lib/components/utils/extended-search-params';
import {useError} from '@bloovo/web-core/hooks';
import {ITranslateFunction, Errors} from '@bloovo/web-core/models';
import {
	appendAdditionalParamsIntoUrlQuery,
	appendQueryParam,
	kbFetch,
	showSuccessToast
} from '@bloovo/web-core/utils';

const useBulkInviteCandidatesSearch = (): {
	openedBulkInviteCandidatesSearchModal: boolean;
	setOpenedBulkInviteCandidatesSearchModal: (opened: boolean) => void;
	handleSubmitBulkInviteCandidatesSearchModal: ({
		payload,
		isSelectAllPagesSelected,
		t
	}: {
		payload: IBulkInviteCandidatesToJob;
		isSelectAllPagesSelected?: boolean;
		t: ITranslateFunction;
	}) => Promise<void>;
	candidatesIds: string[];
	setCandidatesIds: (candidatesIds: string[]) => void;
	error: Errors | null;
	isSubmitted: boolean;
} => {
	const [
		openedBulkInviteCandidatesSearchModal,
		setOpenedBulkInviteCandidatesSearchModal
	] = useState(false);
	const [candidatesIds, setCandidatesIds] = useState<string[]>([]);
	const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
	const params = useParams();
	const jobId = params?.['jobId'] as string;

	const {error, setErrors, resetErrors} = useError();
	const {control} = useForm();
	const watchedListCheckboxCards = useWatch({
		name: 'listCheckboxCards',
		control
	}) as string[];
	const searchParams = useSearchParams();

	useEffect(() => {
		setCandidatesIds(watchedListCheckboxCards);
	}, [watchedListCheckboxCards]);

	const handleSubmitBulkInviteCandidatesSearchModal = async ({
		payload,
		isSelectAllPagesSelected,
		t
	}: {
		payload: IBulkInviteCandidatesToJob;
		isSelectAllPagesSelected?: boolean;
		t: ITranslateFunction;
	}): Promise<void> => {
		resetErrors();
		let bulkInviteQuery = '';
		if (isSelectAllPagesSelected) {
			const keysToClear = ['jobPost', 'page'];
			const updatedSearchParams = clearParamsFromSearchParams({
				searchParams,
				keysToClear
			});
			bulkInviteQuery = `?${appendAdditionalParamsIntoUrlQuery({
				searchParams: updatedSearchParams,
				additionalParams: appendQueryParam({
					key: 'jobPost',
					value: jobId,
					includeAmpersandPrefix: false
				})
			})}`;
		}
		setIsSubmitted(true);
		try {
			await kbFetch(
				`${JOBS_API_LINKS.BULK_INVITE_CANDIDATES_TO_JOB}${bulkInviteQuery}`,
				{
					method: 'POST',
					payload
				}
			);
			setOpenedBulkInviteCandidatesSearchModal(false);
			showSuccessToast({
				title: t('candidates_success_title'),
				message: t('candidates_success_message'),
				t
			});
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsSubmitted(false);
		}
	};

	const handleResetOpenedBulkInviteCandidatesSearchModal = (
		opened: boolean
	) => {
		setOpenedBulkInviteCandidatesSearchModal(opened);
		if (!opened) {
			resetErrors();
			setIsSubmitted(false);
		}
	};

	return {
		error,
		candidatesIds,
		setCandidatesIds,
		isSubmitted,
		openedBulkInviteCandidatesSearchModal,
		setOpenedBulkInviteCandidatesSearchModal:
			handleResetOpenedBulkInviteCandidatesSearchModal,
		handleSubmitBulkInviteCandidatesSearchModal
	};
};

export default useBulkInviteCandidatesSearch;
