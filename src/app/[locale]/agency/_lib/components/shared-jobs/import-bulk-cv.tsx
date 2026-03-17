import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Text, Box} from '@mantine/core';
import {IconFiles} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {KbBlockquoteMessage, KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useScreen} from '@bloovo/web-core/hooks';
import {handleFormErrors} from '@bloovo/web-core/error';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useImportBulkCv} from '@agency/_lib/hooks/use-import-bulk-cv';
import {IImportBulkCvProps} from '@agency/_lib/models/agency-shared-jobs.interface';

export const ImportBulkCv = ({jobPostId}: IImportBulkCvProps): React.ReactElement => {
	const {isMediumScreen} = useScreen();
	const tCore = useTranslations('core');
	const t = useTranslations('agency');
	const {
		methods,
		inputSchema,
		onFileUploadStart,
		onFileUploadEnd,
		onFileUpload,
		error,
		isImportModalOpened,
		openImportModal,
		closeImportModal,
		isValidating
	} = useImportBulkCv({jobPostId});
	const isImporting = methods.formState.isSubmitting || isValidating;
	const errorMassage = error?.message || error?.errors?.[0]?.error?.message;

	return (
		<>
			<KbButton
				schema={{
					size: 'lg',
					label: t('import_bulk_cv'),
					rightSection: <IconFiles size={20} stroke={2} />,
					variant: 'light',
					fullWidth: !!isMediumScreen
				}}
				onClick={openImportModal}
			/>
			<KbModal
				modalSchema={{
					closeIcon: true,
					title: t('import_bulk_cv'),
					submitLabel: tCore('import')
				}}
				onSubmitClick={methods.handleSubmit(onFileUpload, handleFormErrors)}
				isModalFooterDisabled={isImporting}
				onCloseModal={closeImportModal}
				opened={isImportModalOpened}
			>
				<FormProvider {...methods}>
					<Box component="form" onSubmit={methods.handleSubmit(onFileUpload, handleFormErrors)}>
						<KbInputsRenderer
							inputSchema={inputSchema}
							onFileUploadStart={onFileUploadStart}
							onFileUploadEnd={onFileUploadEnd}
						/>

						{error && (
							<Box mt="lg">
								<KbBlockquoteMessage>
									<Text c={LAYOUT_COLORS.DANGER_COLOR}>{errorMassage}</Text>
								</KbBlockquoteMessage>
							</Box>
						)}
					</Box>
				</FormProvider>
			</KbModal>
		</>
	);
};
