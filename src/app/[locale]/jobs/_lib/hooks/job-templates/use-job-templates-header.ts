import {useDisclosure} from '@mantine/hooks';
import {useTransition} from 'react';
import {downloadBlob, kbFetch} from '@bloovo/web-core/utils';
import {useError} from '@bloovo/web-core/hooks';
import {
	IDownloadJobTemplatesForm,
	IJobTemplatesHeaderReturns
} from '@jobs/_lib/models/job-templates/job-templates-interface';
import {JOB_TEMPLATES_APIS} from '@jobs/_lib/constants/apis';

export const useJobTemplatesHeader = (): IJobTemplatesHeaderReturns => {
	const [isDownloadModalOpened, {open: openDownloadModal, close: closeDownloadModal}] = useDisclosure(false);
	const [isImportModalOpened, {open: openImportModal, close: closeImportModal}] = useDisclosure(false);
	const [isValidationModalOpened, {open: openValidationModal, close: closeValidationModal}] = useDisclosure(false);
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
				downloadBlob({blob: fileBlob, name: `${file_key}`});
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
		error,
		isValidationModalOpened,
		closeValidationModal,
		closeImportModal,
		openImportModal,
		isImportModalOpened,
		openValidationModal
	};
};
