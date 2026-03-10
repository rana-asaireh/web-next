import React from 'react';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {getJobTemplatesImportButtonSchema} from '@jobs/_lib/utils/job-templates/job-templates-schema';
import {USER_JOB_TEMPLATE_PERMISSIONS} from '@jobs/_lib/permissions/jobs.job-templete.permissions';
import {KbBlockquoteMessage, KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {handleFormErrors} from '@bloovo/web-core/error';
import {FormProvider} from 'react-hook-form';
import {Box, List} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useImportJobTemplates} from '@jobs/_lib/hooks/job-templates/use-import-job-templates';
import {useDisclosure} from '@mantine/hooks';

export const JobTemplatesImportModalButton = (): React.ReactElement => {
	const t = useTranslations('job_templates');
	const tCore = useTranslations('core');
	const [isImportModalOpened, {open: openImportModal, close: closeImportModal}] = useDisclosure(false);
	const {
		validationErrorsMessage,
		onFileUpload,
		isUploading,
		handleFileUploadStart,
		onFileUploadEnd,
		inputSchema,
		methods
	} = useImportJobTemplates({closeImportModal, isImportModalOpened});
	const isImporting = methods.formState.isSubmitting;

	return (
		<KbProtected {...USER_JOB_TEMPLATE_PERMISSIONS.canUploadJobTemplates()}>
			<KbButton schema={getJobTemplatesImportButtonSchema({t})} onClick={openImportModal} />
			<KbModal
				modalSchema={{
					closeIcon: true,
					title: t('import_job_template'),
					submitLabel: tCore('import'),
					disabled: isImporting || isUploading
				}}
				onSubmitClick={methods.handleSubmit((values) => onFileUpload(values), handleFormErrors)}
				isModalFooterDisabled={isImporting}
				onCloseModal={closeImportModal}
				opened={isImportModalOpened}
			>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit((values) => onFileUpload(values), handleFormErrors)}>
						{inputSchema?.map((schema) => (
							<KbInputsRenderer
								key={schema.name}
								inputSchema={schema}
								onFileUploadStart={handleFileUploadStart}
								onFileUploadEnd={onFileUploadEnd}
							/>
						))}
						{!!validationErrorsMessage?.length && (
							<Box mt="lg">
								<KbBlockquoteMessage>
									<List>
										{validationErrorsMessage.map((message) => (
											<List.Item c={LAYOUT_COLORS.DANGER_COLOR} key={message}>
												{message}
											</List.Item>
										))}
									</List>
								</KbBlockquoteMessage>
							</Box>
						)}
					</form>
				</FormProvider>
			</KbModal>
		</KbProtected>
	);
};
