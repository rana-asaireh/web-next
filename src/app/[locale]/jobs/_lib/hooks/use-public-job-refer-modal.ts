'use client';

import {useState} from 'react';
import {FieldValues} from 'react-hook-form';
import {useLocale, useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useFileUpload} from '@bloovo/web-core/inputs';
import {JOBS_API_LINKS} from '../constants/apis';
import {IUsePublicJobReferModalResult} from '../models/public-job-search.interface';
import {getReferCandidateSchema} from '../utils/public-jobs-schema';

export const usePublicJobReferModal = ({
	jobId,
	jobTitle
}: {
	jobId: string;
	jobTitle: string;
}): IUsePublicJobReferModalResult => {
	const t = useTranslations('public_jobs');
	const locale = useLocale();
	const [loading, setLoading] = useState(false);
	const [submitError, setSubmitError] = useState<string | null>(null);
	const [opened, {open, close}] = useDisclosure(false);

	const {isUploading, loadingDelete, onFileUploadStart, onFileUploadEnd, deleteFileFromServer} = useFileUpload();

	const inputSchema = getReferCandidateSchema({
		t,
		locale
	});

	const methods = useZodForm({
		inputSchema,
		validateDependencyFields: true
	});

	const onSubmit = async (data: FieldValues) => {
		setLoading(true);
		setSubmitError(null);
		try {
			await kbFetch(JOBS_API_LINKS.REFER_CANDIDATE, {
				method: 'POST',
				payload: {
					...data,
					jobPost: jobId
				}
			});

			showSuccessToast({
				title: t('successfully_referred'),
				message: t('candidate_referred_success', {jobTitle}),
				t
			});
			handleClose();
		} catch (error: unknown) {
			const message = error instanceof Error ? error.message : t('an_error_occurred');
			setSubmitError(message);
		} finally {
			setLoading(false);
		}
	};

	const handleClose = async () => {
		const cvFileId = methods.getValues('cv');
		if (cvFileId) {
			await deleteFileFromServer({ids: [cvFileId]});
		}
		close();
		methods.reset();
		setSubmitError(null);
	};

	return {
		opened,
		methods,
		loading,
		submitError,
		inputSchema,
		isUploading,
		loadingDelete,
		open,
		handleClose,
		onSubmit,
		onFileUploadStart,
		onFileUploadEnd
	};
};
