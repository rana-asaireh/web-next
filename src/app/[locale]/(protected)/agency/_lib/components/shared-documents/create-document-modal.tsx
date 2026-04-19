import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useDocumentModal} from '@agency/_lib/hooks/shared-documents/use-document-modal';
import {FormProvider} from 'react-hook-form';
import {Grid} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useTranslations} from 'next-intl';
import {IDocumentFormModalProps} from '@agency/_lib/models/shared-documents.interface';
import {useFileUpload} from '@bloovo/web-core/inputs';

export const CreateDocumentModal = ({
	opened,
	onClose,
	selectedDocument,
	agencyId
}: IDocumentFormModalProps): React.ReactElement => {
	const {isUploading, onFileUploadStart, onFileUploadEnd} = useFileUpload();
	const {isEditMode, isSubmitting, handleSubmit, form, inputSchema, handleClose} = useDocumentModal({
		onClose,
		selectedDocument,
		agencyId
	});
	const t = useTranslations('agency');
	const modalTitle = isEditMode ? t('edit_document') : t('create_document');

	return (
		<KbModal
			modalSchema={{
				title: modalTitle,
				submitLabel: isEditMode ? t('update') : t('add'),
				closeLabel: t('close'),
				closeIcon: true,
				disabled: isUploading
			}}
			isModalFooterDisabled={isSubmitting}
			opened={opened}
			onCloseModal={handleClose}
			onSubmitClick={form.handleSubmit(handleSubmit, handleFormErrors)}
		>
			<FormProvider {...form}>
				<form onSubmit={form.handleSubmit(handleSubmit, handleFormErrors)}>
					<Grid>
						{inputSchema.map((schema) => (
							<Grid.Col key={schema.name} span={12} mb={schema.name === 'file_key' ? 'md' : ''}>
								<KbInputsRenderer
									inputSchema={schema}
									onFileUploadEnd={onFileUploadEnd}
									onFileUploadStart={onFileUploadStart}
								/>
							</Grid.Col>
						))}
					</Grid>
				</form>
			</FormProvider>
		</KbModal>
	);
};
