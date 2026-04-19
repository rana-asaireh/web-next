import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {Box, Grid} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useSubmitCertificateModal} from '@users/_lib/hooks/use-submit-certificate-modal';
import {useFileUpload} from '@bloovo/web-core/inputs';
import {ICertificateModalProps} from '@users/_lib/models/user.interface';

export const SubmitCertificateModal = ({
	addCertificate,
	updateCertificate,
	isSubmitCertificateModalOpened,
	closeSubmitCertificateModal,
	certificateData,
	setCertificateData,
	handlerComponent
}: ICertificateModalProps): React.ReactElement => {
	const {addCertificateMethods, handleSubmitCertificate, inputSchema} = useSubmitCertificateModal({
		certificateData,
		addCertificate,
		updateCertificate,
		closeSubmitCertificateModal,
		setCertificateData
	});
	const {isUploading, onFileUploadStart, onFileUploadEnd} = useFileUpload();
	const t = useTranslations('users_list');

	return (
		<Box mt={'md'}>
			{handlerComponent}
			<KbModal
				modalSchema={{
					closeIcon: true,
					title: t('upload_cv'),
					submitLabel: t('update'),
					size: 'xl',
					disabled: isUploading
				}}
				onSubmitClick={addCertificateMethods.handleSubmit(handleSubmitCertificate, handleFormErrors)}
				onCloseModal={() => {
					closeSubmitCertificateModal();
					setCertificateData({
						certificate: '',
						document: '',
						end_date: '',
						institute_name: '',
						start_date: '',
						index: -1
					});
				}}
				opened={isSubmitCertificateModalOpened}
			>
				<FormProvider {...addCertificateMethods}>
					<form onSubmit={addCertificateMethods.handleSubmit(handleSubmitCertificate, handleFormErrors)}>
						<Grid gutter="md" mt="md">
							{inputSchema?.map((schema) => (
								<Grid.Col key={schema.name} span={schema.columnsSpan}>
									<KbInputsRenderer
										inputSchema={schema}
										onFileUploadStart={onFileUploadStart}
										onFileUploadEnd={onFileUploadEnd}
									/>
								</Grid.Col>
							))}
						</Grid>
					</form>
				</FormProvider>
			</KbModal>
		</Box>
	);
};
