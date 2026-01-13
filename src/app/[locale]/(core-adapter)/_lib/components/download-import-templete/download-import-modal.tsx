import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {FormProvider} from 'react-hook-form';
import {Box, Grid, GridCol, Text} from '@mantine/core';
import {KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import React from 'react';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useTranslations} from 'next-intl';
import {IDownloadImportModalProps} from '@core-adapter/_lib/model/download-import-template.interface';
import {handleFormErrors} from '@bloovo/web-core/error';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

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
	const tCore = useTranslations('core');

	return (
		<KbModal
			modalSchema={{
				closeIcon: true,
				title: importModalTitle,
				type: 'submit',
				submitLabel: tCore('import')
			}}
			onSubmitClick={methods.handleSubmit(importHandler, handleFormErrors)}
			isModalFooterDisabled={isSubmitting}
			onCloseModal={closeModal}
			setOpened={closeModal}
			opened={isModalOpened}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(importHandler, handleFormErrors)}>
					<Grid>
						{inputSchema?.map((schema) => (
							<GridCol key={schema.name}>
								<KbInputsRenderer inputSchema={schema} />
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
