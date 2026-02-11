import {KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useEffect} from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {handleFormErrors} from '@bloovo/web-core/error';
import {Box, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useImportJobTemplates} from '@settings/_lib/hooks/job-templates/use-import-job-templates';

export const JobTemplatesImportModal = ({
	isImportModalOpened,
	closeImportModal,
	openValidationModal
}: {
	isImportModalOpened: boolean;
	closeImportModal: () => void;
	openValidationModal: () => void;
}): React.ReactElement => {
	const {
		isImporting,
		setValidationErrorsMessage,
		validationErrorsMessage,
		onFileUpload,
		isUploading,
		handleOnFileUploadStart,
		onFileUploadEnd,
		inputSchema,
		methods
	} = useImportJobTemplates({closeImportModal, openValidationModal});
	const t = useTranslations('job_templates');
	const tCore = useTranslations('core');

	useEffect(() => {
		methods.reset();
		setValidationErrorsMessage('');
	}, [isImportModalOpened]);

	return (
		<KbModal
			modalSchema={{
				closeIcon: true,
				title: t('import_job_template'),
				type: 'submit',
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
							onFileUploadStart={handleOnFileUploadStart}
							onFileUploadEnd={onFileUploadEnd}
						/>
					))}
					{validationErrorsMessage && (
						<Box mt="lg">
							<KbBlockquoteMessage>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>{validationErrorsMessage}</Text>
							</KbBlockquoteMessage>
						</Box>
					)}
				</form>
			</FormProvider>
		</KbModal>
	);
};
