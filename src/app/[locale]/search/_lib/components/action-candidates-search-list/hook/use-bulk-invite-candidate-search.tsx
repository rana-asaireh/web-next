import {useEffect, useState} from 'react';
import {useWatch} from 'react-hook-form';
import {IBulkInviteCandidatesToJob} from '@jobs/_lib/models/invite-candidates-to-job.interface';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {Errors} from '@core/models/error.class';
import useError from '@hooks/use-error';
import {
	appendAdditionalParamsIntoUrlQuery,
	appendQueryParam
} from '@core/utils/params';
import {useParams, useSearchParams} from 'next/navigation';
import {showSuccessToast} from '@/core/utils/notifications';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {clearParamsFromSearchParams} from '@search/_lib/components/utils/extended-search-params';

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
	const watchedListCheckboxCards = useWatch({
		name: 'listCheckboxCards'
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
			await jbFetch(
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
