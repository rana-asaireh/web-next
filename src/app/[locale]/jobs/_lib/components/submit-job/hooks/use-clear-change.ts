import {useTranslations} from 'next-intl';
import {Dispatch, SetStateAction, useState} from 'react';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {revalidateJobList} from '@jobs/_lib/components/submit-job/utils/submit-job-utils';
import {IKbModalSchema} from '@bloovo/web-core/ui';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';

const useClearChange = (): {
	openClearChangesModal: boolean;
	modalSchema: IKbModalSchema;
	setOpenClearChangesModal: Dispatch<SetStateAction<boolean>>;
	submitClearChanges: ({jobPostId}: {jobPostId: string}) => Promise<void>;
} => {
	const t = useTranslations('jobs');
	const [openClearChangesModal, setOpenClearChangesModal] = useState(false);
	const modalSchema: IKbModalSchema = {
		title: t('your_changes_will_be_lost'),
		growSubmitButtons: true,
		size: 'sm',
		submitLabel: t('yes'),
		closeLabel: t('no')
	};

	const submitClearChanges = async ({jobPostId}: {jobPostId: string}) => {
		await kbFetch(JOBS_API_LINKS.CLEAR_CHANGES.replace('{id}', jobPostId), {
			method: 'DELETE'
		});
		showSuccessToast({
			t,
			message: t('your_draft_data_has_been_cleared_successfully'),
			title: t('data_cleared')
		});
		updateJobDataAndJobList({jobPostId});
	};
	const updateJobDataAndJobList = ({jobPostId}: {jobPostId: string}) => {
		revalidateJobList({
			keysToRevalidate: [JOBS_API_LINKS.JOBS_LIST]
		});
		// Splitting these calls because adding revalidate: true to the first one
		// will call a draft API that returns a 404 error.
		revalidateJobList({
			keysToRevalidate: [
				JOBS_API_LINKS.EDIT_JOB.replace('{id}', jobPostId)
			],
			revalidate: true
		});
	};

	return {
		openClearChangesModal,
		modalSchema,
		setOpenClearChangesModal,
		submitClearChanges
	};
};

export default useClearChange;
