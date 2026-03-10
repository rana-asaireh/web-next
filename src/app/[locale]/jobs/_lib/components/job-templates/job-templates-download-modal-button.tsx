import React, {useEffect} from 'react';
import {useJobTemplatesHeader} from '@jobs/_lib/hooks/job-templates/use-job-templates-header';
import {useLocale, useTranslations} from 'next-intl';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {USER_JOB_TEMPLATE_PERMISSIONS} from '@jobs/_lib/permissions/jobs.job-templete.permissions';
import {KbBlockquoteMessage, KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {
	getJobTemplatesDownloadButtonSchema,
	getJobTemplatesDownloadSchema
} from '@jobs/_lib/utils/job-templates/job-templates-schema';
import {handleFormErrors} from '@bloovo/web-core/error';
import {FormProvider} from 'react-hook-form';
import {Box, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {IDownloadJobTemplatesForm} from '@jobs/_lib/models/job-templates/job-templates-interface';

export const JobTemplatesDownloadModalButton = (): React.ReactElement => {
	const t = useTranslations('job_templates');
	const {isDownloadModalOpened, openDownloadModal, closeDownloadModal, onSubmit, error} = useJobTemplatesHeader();
	const locale = useLocale();
	const inputSchema = getJobTemplatesDownloadSchema({t, locale});
	const methods = useZodForm<IDownloadJobTemplatesForm>({inputSchema, defaultValues: {orgStructureId: ''}});
	useEffect(() => {
		methods.reset();
	}, [isDownloadModalOpened]);

	return (
		<KbProtected {...USER_JOB_TEMPLATE_PERMISSIONS.canDownloadJobTemplates()}>
			<KbButton schema={getJobTemplatesDownloadButtonSchema({t})} onClick={openDownloadModal} />
			<KbModal
				modalSchema={{
					closeIcon: true,
					title: t('job_templates_download_title')
				}}
				onSubmitClick={methods.handleSubmit(onSubmit, handleFormErrors)}
				isModalFooterDisabled={methods.formState.isSubmitting}
				onCloseModal={closeDownloadModal}
				opened={isDownloadModalOpened}
			>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
						{inputSchema?.map((schema) => <KbInputsRenderer inputSchema={schema} key={schema.name} />)}
					</form>
				</FormProvider>
				{error?.message && (
					<Box mt="lg">
						<KbBlockquoteMessage>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.message}</Text>
						</KbBlockquoteMessage>
					</Box>
				)}
			</KbModal>
		</KbProtected>
	);
};
