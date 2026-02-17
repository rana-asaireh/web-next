import React, {ReactElement, useEffect} from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {FormProvider} from 'react-hook-form';
import {KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useLocale, useTranslations} from 'next-intl';
import {IDownloadJobTemplatesForm} from '@users/_lib/models/job-templates.interface';
import {Box, Text} from '@mantine/core';
import {getJobTemplatesDownloadSchema} from '@settings/_lib/utils/job-templates/job-templates.schema';

export const JobTemplatesDownloadModal = ({
	closeDownloadModal,
	isDownloadModalOpened,
	onSubmit,
	isSubmitting,
	error
}: {
	closeDownloadModal: () => void;
	isDownloadModalOpened: boolean;
	onSubmit: ({orgStructureId}: IDownloadJobTemplatesForm) => void;
	isSubmitting: boolean;
	error: Error | null;
}): ReactElement => {
	const locale = useLocale();
	const t = useTranslations('job_templates');
	const inputSchema = getJobTemplatesDownloadSchema({t, locale});
	const methods = useZodForm<IDownloadJobTemplatesForm>({inputSchema, defaultValues: {orgStructureId: ''}});
	useEffect(() => {
		methods.reset();
	}, [isDownloadModalOpened]);

	return (
		<KbModal
			modalSchema={{
				closeIcon: true,
				title: t('job_templates_download_title'),
				type: 'submit',
				disabled: isSubmitting
			}}
			onSubmitClick={methods.handleSubmit(onSubmit)}
			isModalFooterDisabled={isSubmitting}
			onCloseModal={closeDownloadModal}
			opened={isDownloadModalOpened}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(onSubmit)}>
					{inputSchema?.map((schema) => <KbInputsRenderer inputSchema={schema} key={schema.name} />)}
				</form>
			</FormProvider>
			{error?.message && (
				<Box mt="lg">
					<KbBlockquoteMessage>
						<Text c="danger.5">{error?.message}</Text>
					</KbBlockquoteMessage>
				</Box>
			)}
		</KbModal>
	);
};
