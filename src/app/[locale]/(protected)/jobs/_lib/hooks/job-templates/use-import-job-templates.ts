import {useEffect, useState} from 'react';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useFileUpload} from '@bloovo/web-core/inputs';
import {useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {
	IJobTemplatesDownload,
	IJobTemplatesError,
	IJobTemplatesImportReturns
} from '@jobs/_lib/models/job-templates/job-templates-interface';
import {JOB_TEMPLATES_APIS} from '@jobs/_lib/constants/apis';
import {getJobTemplatesUploadSchema} from '@locale/jobs/_lib/utils/job-templates/job-templates-schema';
import {
	getImportTemplateErrorMessages,
	parseJobTemplateExcelFile
} from '@locale/jobs/_lib/utils/job-templates/job-templates';

export const useImportJobTemplates = ({
	closeImportModal,
	isImportModalOpened
}: {
	closeImportModal: () => void;
	isImportModalOpened: boolean;
}): IJobTemplatesImportReturns => {
	const {isUploading, onFileUploadStart, onFileUploadEnd} = useFileUpload();
	// Stores validation error messages returned from the server when importing job templates fails
	const [validationErrorsMessage, setValidationErrorsMessage] = useState<string[]>([]);
	const t = useTranslations('job_templates');
	const inputSchema = getJobTemplatesUploadSchema({t});
	const methods = useZodForm<IJobTemplatesDownload>({
		inputSchema: [inputSchema]
	});
	useEffect(() => {
		methods.reset();
		setValidationErrorsMessage([]);
	}, [isImportModalOpened]);

	const onFileUpload = async (values: IJobTemplatesDownload) => {
		try {
			setValidationErrorsMessage([]);
			const {import_file} = values || {};
			const payload = await parseJobTemplateExcelFile({file: import_file, t});
			if (!payload.length) {
				setValidationErrorsMessage([t('job_template_imported_empty_file')]);

				return;
			}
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
			const message = (error as Error)?.message;
			const errors = (error as IJobTemplatesError)?.errors || [];
			if (typeof message == 'string' && !errors.length) {
				setValidationErrorsMessage([message]);

				return;
			}

			const errorMessages = getImportTemplateErrorMessages({errors});
			setValidationErrorsMessage(errorMessages);
		}
	};
	const handleFileUploadStart = ({key}: {key: string}) => {
		setValidationErrorsMessage([]);
		onFileUploadStart({key});
	};

	return {
		onFileUpload,
		validationErrorsMessage,
		setValidationErrorsMessage,
		isUploading,
		handleFileUploadStart,
		onFileUploadEnd,
		methods,
		inputSchema
	};
};
