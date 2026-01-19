import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {FormProvider} from 'react-hook-form';
import {Box, Text} from '@mantine/core';
import {KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import React from 'react';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useTranslations} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useFileUpload} from '@bloovo/web-core/inputs';
import {
	IDownloadImportModalProps,
	ISalaryScaleDownloadImportSchema
} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {getSalaryScaleStructureSchema} from '@settings/_lib/utils/offer-settings/salary-scale-level-schema';
import {useSalaryScaleDownloadImport} from '@settings/_lib/hooks/offer-settings/use-salary-scale-download-import';

export const SalaryScaleDownloadImportModal = ({
	isModalOpened,
	closeModal
}: IDownloadImportModalProps): React.ReactElement => {
	const t = useTranslations('salary_scale_structure');
	const inputSchema = getSalaryScaleStructureSchema({t});
	const methods = useZodForm<ISalaryScaleDownloadImportSchema>({
		inputSchema: inputSchema
	});
	const {isUploading, onFileUploadStart, onFileUploadEnd} = useFileUpload();
	const tCore = useTranslations('core');
	const {importHandler, isStartImport, error} = useSalaryScaleDownloadImport();

	return (
		<KbModal
			modalSchema={{
				closeIcon: true,
				title: t('import_salary_scale_structure'),
				type: 'submit',
				submitLabel: tCore('import'),
				disabled: isStartImport || isUploading
			}}
			onSubmitClick={methods.handleSubmit((values) => importHandler(values), handleFormErrors)}
			isModalFooterDisabled={isStartImport}
			onCloseModal={closeModal}
			opened={isModalOpened}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit((values) => importHandler(values), handleFormErrors)}>
					{inputSchema?.map((schema) => (
						<KbInputsRenderer
							key={schema.name}
							inputSchema={schema}
							onFileUploadStart={onFileUploadStart}
							onFileUploadEnd={onFileUploadEnd}
						/>
					))}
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
