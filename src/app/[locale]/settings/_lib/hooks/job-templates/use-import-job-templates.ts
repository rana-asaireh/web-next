import {useState, useTransition} from 'react';
import {IJobTemplatesDownload} from '@users/_lib/models/job-templates.interface';
import {parseJobTemplateExcelFile, parseValidationErrors} from '@settings/_lib/utils/job-templates/job-templates';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {JOB_TEMPLATES_APIS} from '@settings/_lib/constants/api';
import {useFileUpload} from '@bloovo/web-core/inputs';
import {useTranslations} from 'next-intl';
import {getJobTemplatesUploadSchema} from '@settings/_lib/utils/job-templates/job-templates.schema';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {InputSchema} from '@bloovo/web-core/ui';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

export const useImportJobTemplates = ({
	openValidationModal,
	closeImportModal
}: {
	openValidationModal: () => void;
	closeImportModal: () => void;
}): {
	onFileUpload: (values: IJobTemplatesDownload) => Promise<void>;
	validationErrorsMessage: string[];
	isImporting: boolean;
	setValidationErrorsMessage: React.Dispatch<React.SetStateAction<string[]>>;
	isUploading: boolean;
	handleOnFileUploadStart: ({key}: {key: string}) => void;
	onFileUploadEnd: ({key}: {key: string}) => void;
	methods: ReturnType<typeof useZodForm<IJobTemplatesDownload>>;
	inputSchema: InputSchema[];
} => {
	const {isUploading, onFileUploadStart, onFileUploadEnd} = useFileUpload();
	const [isImporting, setIsImporting] = useTransition();
	const [validationErrorsMessage, setValidationErrorsMessage] = useState<string[]>([]);
	const t = useTranslations('job_templates');

	const inputSchema = getJobTemplatesUploadSchema({t});
	const methods = useZodForm<IJobTemplatesDownload>({
		inputSchema
	});
	const onFileUpload = async (values: IJobTemplatesDownload) => {
		setIsImporting(async () => {
			try {
				setValidationErrorsMessage([]);
				const {import_file} = values || {};
				const payload = await parseJobTemplateExcelFile(import_file);
				await kbFetch(JOB_TEMPLATES_APIS.UPLOAD_JOB_TEMPLATE, {
					method: 'POST',
					payload
				});
				showSuccessToast({
					message: t('job_template_imported_successfully')
				});
				await revalidateByBaseApiKeys({keysToRevalidate: [JOB_TEMPLATES_APIS.GET_JOB_TEMPLATES_LIST]});
				closeImportModal();
			} catch (error) {
				const errors =
					(error as {errors?: Array<{error: {message?: string; row?: number}}> | string[]})?.errors || [];
				const parseErrors =
					parseValidationErrors(errors as Array<{error: {message?: string; row?: number}}> | string[]) || [];
				let message = [] as string[];
				if (parseErrors) {
					for (const errs of parseErrors.values()) {
						message.push(...errs);
					}
				}
				setValidationErrorsMessage(message);
				if (!message.length) openValidationModal();
			}
		});
	};
	const handleOnFileUploadStart = ({key}: {key: string}) => {
		setValidationErrorsMessage([]);
		onFileUploadStart({key});
	};

	return {
		onFileUpload,
		validationErrorsMessage,
		isImporting,
		setValidationErrorsMessage,
		isUploading,
		handleOnFileUploadStart,
		onFileUploadEnd,
		methods,
		inputSchema
	};
};
