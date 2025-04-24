import {IJbModalSchema} from '@core/ui/components/jb-modal/models/jb-modal.interface';
import {useTranslations} from 'next-intl';
import {Dispatch, SetStateAction, useState} from 'react';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {showSuccessToast} from '@core/utils/notifications';
import {revalidateJobList} from '@jobs/_lib/components/submit-job/utils/submit-job-utils';

const useClearChange = (): {
	openClearChangesModal: boolean;
	modalSchema: IJbModalSchema;
	setOpenClearChangesModal: Dispatch<SetStateAction<boolean>>;
	submitClearChanges: ({jobPostId}: {jobPostId: string}) => Promise<void>;
} => {
	const t = useTranslations('jobs');
	const [openClearChangesModal, setOpenClearChangesModal] = useState(false);
	const modalSchema: IJbModalSchema = {
		title: t('your_changes_will_be_lost'),
		growSubmitButtons: true,
		size: 'sm',
		submitLabel: t('yes'),
		closeLabel: t('no')
	};

	const submitClearChanges = async ({jobPostId}: {jobPostId: string}) => {
		await jbFetch(JOBS_API_LINKS.CLEAR_CHANGES.replace('{id}', jobPostId), {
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
