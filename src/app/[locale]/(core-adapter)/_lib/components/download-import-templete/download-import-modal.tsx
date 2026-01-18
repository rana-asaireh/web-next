import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {FieldValues, FormProvider} from 'react-hook-form';
import {Box, Grid, GridCol, Text} from '@mantine/core';
import {KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import React from 'react';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useTranslations} from 'next-intl';
import {IDownloadImportModalProps} from '@core-adapter/_lib/model/download-import-template.interface';
import {handleFormErrors} from '@bloovo/web-core/error';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useFileUpload} from '@bloovo/web-core/inputs';

export const DownloadImportModal = ({
	isModalOpened,
	closeModal,
	importHandler,
	inputSchema,
	isSubmitting,
	importModalTitle,
	error
}: IDownloadImportModalProps): React.ReactElement => {
	const methods = useZodForm({
		inputSchema: inputSchema
	});
	const {isUploading, onFileUploadStart, onFileUploadEnd} = useFileUpload();
	const tCore = useTranslations('core');
	const onSubmit = async (values: FieldValues) => {
		await importHandler(values);
		// closeModal();
		// methods.reset({});
	};

	return (
		<KbModal
			modalSchema={{
				closeIcon: true,
				title: importModalTitle,
				type: 'submit',
				submitLabel: tCore('import'),
				disabled: isSubmitting || isUploading
			}}
			onSubmitClick={methods.handleSubmit((values) => onSubmit(values), handleFormErrors)}
			isModalFooterDisabled={isSubmitting}
			onCloseModal={closeModal}
			setOpened={closeModal}
			opened={isModalOpened}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit((values) => onSubmit(values), handleFormErrors)}>
					<Grid>
						{inputSchema?.map((schema) => (
							<GridCol key={schema.name}>
								<KbInputsRenderer
									inputSchema={schema}
									onFileUploadStart={onFileUploadStart}
									onFileUploadEnd={onFileUploadEnd}
								/>
							</GridCol>
						))}
					</Grid>
					{error?.message && (
						<Box mt="lg">
							<KbBlockquoteMessage>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error.message}</Text>
							</KbBlockquoteMessage>
						</Box>
					)}
				</form>
			</FormProvider>
		</KbModal>
	);
};
