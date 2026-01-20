import {useDisclosure} from '@mantine/hooks';
import {useTransition} from 'react';
import {IDownloadJobTemplatesForm, IJobTemplatesHeaderReturns} from '@users/_lib/models/job-templates.interface';
import {downloadBlob, kbFetch} from '@bloovo/web-core/utils';
import {JOB_TEMPLATES_APIS} from '@users/_lib/constants/apis';
import {useError} from '@bloovo/web-core/hooks';

export const useJobTemplatesHeader = (): IJobTemplatesHeaderReturns => {
	const [isDownloadModalOpened, {open: openDownloadModal, close: closeDownloadModal}] = useDisclosure(false);
	const {error, setErrors, resetErrors} = useError();

	const [isSubmitting, setIsSubmitting] = useTransition();
	const onDownloadSubmit = ({orgStructureId}: IDownloadJobTemplatesForm) => {
		resetErrors();
		setIsSubmitting(async () => {
			try {
				const {file_key} = (await kbFetch(
					JOB_TEMPLATES_APIS.GET_JOB_TEMPLATES_ORG_TEMPLATE({orgStructureId})
				)) as {
					file_key: string;
				};
				const fileBlob = await kbFetch<Blob>(JOB_TEMPLATES_APIS.GET_FILE_BLOB({file_key}));
				downloadBlob({blob: fileBlob, name: 'bulk-job-template-upload'});
				closeDownloadModal();
			} catch (error) {
				setErrors(error as Error);
			}
		});
	};

	return {
		isDownloadModalOpened,
		openDownloadModal,
		closeDownloadModal,
		onDownloadSubmit,
		isSubmitting,
		error
	};
};
