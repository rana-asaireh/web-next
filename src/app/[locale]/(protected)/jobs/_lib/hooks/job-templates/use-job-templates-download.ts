import {useDisclosure} from '@mantine/hooks';
import {downloadBlob, kbFetch} from '@bloovo/web-core/utils';
import {useError} from '@bloovo/web-core/hooks';
import {
	IDownloadJobTemplatesForm,
	IJobTemplatesDownloadModalReturns
} from '@jobs/_lib/models/job-templates/job-templates-interface';
import {JOB_TEMPLATES_APIS} from '@jobs/_lib/constants/apis';
import {useEffect} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {GET_FILE_URL} from '@files/_lib/constants/apis';
import {getJobTemplatesDownloadSchema} from '@locale/jobs/_lib/utils/job-templates/job-templates-schema';

export const useJobTemplatesDownload = (): IJobTemplatesDownloadModalReturns => {
	const locale = useLocale();
	const t = useTranslations('job_templates');
	const inputSchema = getJobTemplatesDownloadSchema({t, locale});
	const [isDownloadModalOpened, {open: openDownloadModal, close: closeDownloadModal}] = useDisclosure(false);
	const {error, setErrors, resetErrors} = useError();
	const methods = useZodForm<IDownloadJobTemplatesForm>({
		inputSchema: [inputSchema],
		defaultValues: {orgStructureId: ''}
	});

	const onSubmit = async ({orgStructureId}: IDownloadJobTemplatesForm) => {
		resetErrors();
		try {
			const {file_key} = (await kbFetch(JOB_TEMPLATES_APIS.GET_JOB_TEMPLATES_ORG_TEMPLATE({orgStructureId}))) as {
				file_key: string;
			};
			const fileBlob = await kbFetch<Blob>(GET_FILE_URL({file_key}));
			downloadBlob({blob: fileBlob, name: `${file_key}`});
			closeDownloadModal();
		} catch (error) {
			setErrors(error as Error);
		}
	};
	useEffect(() => {
		methods.reset();
	}, [isDownloadModalOpened]);

	return {
		isDownloadModalOpened,
		openDownloadModal,
		closeDownloadModal,
		onSubmit,
		error,
		methods,
		inputSchema
	};
};
