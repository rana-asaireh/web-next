import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {Box, Grid, GridCol} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {ICertificateModalProps} from '@agency/_lib/models/agency-shared-jobs.interface';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useAddCertificateModal} from '@users/_lib/hooks/use-add-certificate-modal';
import {useFileUpload} from '@bloovo/web-core/inputs';

export const AddCertificateModal = ({
	addCertificate,
	updateCertificate,
	closeAddCertificateModal,
	openAddCertificateModal,
	isAddCertificateModalOpened,
	certificateData,
	setCertificateData,
	externalHandlerComponent
}: ICertificateModalProps): React.ReactElement => {
	const {addCertificateMethods, handleAddCertificate, inputSchema} = useAddCertificateModal({
		certificateData,
		addCertificate,
		updateCertificate,
		closeAddCertificateModal,
		setCertificateData
	});
	const {isUploading, onFileUploadStart, onFileUploadEnd} = useFileUpload();
	const t = useTranslations('agency');

	return (
		<Box mt={'md'}>
			{externalHandlerComponent ? (
				externalHandlerComponent
			) : (
				<KbButton
					schema={{
						type: 'button',
						label: t('add_certificates'),
						fullWidth: false,
						variant: 'light'
					}}
					onClick={openAddCertificateModal}
				/>
			)}

			<KbModal
				modalSchema={{
					closeIcon: true,
					title: t('upload_cv'),
					submitLabel: t('update'),
					size: 'xl',
					disabled: isUploading
				}}
				onSubmitClick={addCertificateMethods.handleSubmit(handleAddCertificate, handleFormErrors)}
				onCloseModal={() => {
					closeAddCertificateModal();
					setCertificateData({
						certificate: '',
						document: '',
						end_date: '',
						institute_name: '',
						start_date: '',
						index: -1
					});
				}}
				opened={isAddCertificateModalOpened}
			>
				<FormProvider {...addCertificateMethods}>
					<Grid gutter="md" mt="md">
						{inputSchema?.map((schema) => (
							<GridCol key={schema.name} span={schema.columnsSpan}>
								<KbInputsRenderer
									inputSchema={schema}
									onFileUploadStart={onFileUploadStart}
									onFileUploadEnd={onFileUploadEnd}
								/>
							</GridCol>
						))}
					</Grid>
				</FormProvider>
			</KbModal>
		</Box>
	);
};
