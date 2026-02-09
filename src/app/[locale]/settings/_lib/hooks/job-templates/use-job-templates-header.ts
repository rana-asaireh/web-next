import {useDisclosure} from '@mantine/hooks';
import {useState, useTransition} from 'react';
import {
	IDownloadJobTemplatesForm,
	IJobTemplatesDownload,
	IJobTemplatesHeaderReturns
} from '@users/_lib/models/job-templates.interface';
import {downloadBlob, kbFetch} from '@bloovo/web-core/utils';
import {useError} from '@bloovo/web-core/hooks';
import {JOB_TEMPLATES_APIS} from '@settings/_lib/constants/api';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useFileUpload} from '@bloovo/web-core/inputs';
import {getJobTemplatesUploadSchema} from '@settings/_lib/utils/job-templates/job-templates.schema';
import {parseJobTemplateExcelFile, parseValidationErrors} from '@settings/_lib/utils/job-templates/job-templates';

export const useJobTemplatesHeader = (): IJobTemplatesHeaderReturns => {
	const [isDownloadModalOpened, {open: openDownloadModal, close: closeDownloadModal}] = useDisclosure(false);
	const [isValidationModalOpened, {open: openValidationModal, close: closeValidationModal}] = useDisclosure(false);
	const [validationErrorsMessage, setValidationErrors] = useState('');
	const {isUploading, onFileUploadStart, onFileUploadEnd} = useFileUpload();
	const {error, setErrors, resetErrors} = useError();
	const [isSubmitting, setIsSubmitting] = useTransition();
	const [isImporting, setIsImporting] = useTransition();
	const inputSchema = getJobTemplatesUploadSchema();

	const methods = useZodForm<IJobTemplatesDownload>({
		inputSchema: [inputSchema]
	});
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
	const onFileUpload = async () => {
		setIsImporting(async () => {
			try {
				const file = methods.getValues('import_file');
				const payload = await parseJobTemplateExcelFile(file);
				await kbFetch(JOB_TEMPLATES_APIS.UPLOAD_JOB_TEMPLATE, {
					method: 'POST',
					payload
				});
			} catch (error) {
				const errors =
					(error as {errors?: Array<{error: {message?: string; row?: number}}> | string[]})?.errors || [];
				const parseErrors =
					parseValidationErrors(errors as Array<{error: {message?: string; row?: number}}> | string[]) || [];
				let message = '';
				parseErrors.values().forEach((error) => {
					message += ` ${error} \n`;
				});
				setValidationErrors(message);
				if (message !== '') openValidationModal();
			} finally {
				methods.reset({import_file: undefined});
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
		methods,
		onFileUpload,
		inputSchema,
		isImporting,
		isUploading,
		onFileUploadStart,
		onFileUploadEnd,
		isValidationModalOpened,
		validationErrorsMessage,
		closeValidationModal
	};
};
