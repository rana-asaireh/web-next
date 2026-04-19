import React from 'react';
import {useTranslations} from 'next-intl';
import {KbBlockquoteMessage, KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useUploadCv} from '@users/_lib/hooks/use-upload-cv';
import {handleFormErrors} from '@bloovo/web-core/error';
import {Box, Flex, Grid, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useFileUpload} from '@bloovo/web-core/inputs';
import {IUploadCvModalProps} from '@users/_lib/models/user.interface';
import {CertificateCard} from '@users/_lib/components/candidate-certificate/certificate-card';
import {SubmitCertificateModal} from '@users/_lib/components/candidate-certificate/submit-certificate-modal';
import {miscColors} from '@theme/_lib/utils/theme.constant';

export const UploadCvModal = ({
	jobPostId,
	agencyId,
	shouldShowCertificateSection,
	uploadCvHandlerComponent,
	isUploadCvModalOpened,
	closeUploadCvModal
}: IUploadCvModalProps): React.ReactElement => {
	const t = useTranslations('agency');

	const {isUploading, onFileUploadStart, onFileUploadEnd} = useFileUpload();
	const {
		methods,
		inputSchema,
		onSubmit,
		error,
		closeSubmitCertificateModal,
		openSubmitCertificateModal,
		isSubmitCertificateModalOpened,
		addCertificate,
		removeCertificate,
		updateCertificate,
		fields,
		certificateData,
		handleUpdateCertificate,
		setCertificateData,
		fileUploadFields
	} = useUploadCv({
		jobPostId,
		agencyId,
		closeUploadCvModal,
		isUploadCvModalOpened
	});

	return (
		<>
			{uploadCvHandlerComponent}
			<KbModal
				modalSchema={{
					closeIcon: true,
					title: t('upload_cv'),
					submitLabel: t('upload_now'),
					size: 'xl',
					disabled: isUploading
				}}
				onSubmitClick={methods.handleSubmit(onSubmit, handleFormErrors)}
				onCloseModal={closeUploadCvModal}
				opened={isUploadCvModalOpened}
				isModalFooterDisabled={methods.formState.isSubmitting}
			>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
						<Grid gutter="md" mt="md">
							{inputSchema?.map((schema) => (
								<Grid.Col key={schema.name} span={schema.columnsSpan}>
									<KbInputsRenderer inputSchema={schema} />
								</Grid.Col>
							))}
						</Grid>
						<Flex bg={miscColors[10]} my="md" p="md" direction="column" bdrs="md">
							{!shouldShowCertificateSection && <Text>{t('summary')}</Text>}
							<Grid gutter="md" mt="md">
								{fileUploadFields?.map((schema) => (
									<Grid.Col key={schema.name} span={schema.columnsSpan}>
										<KbInputsRenderer
											inputSchema={schema}
											onFileUploadStart={onFileUploadStart}
											onFileUploadEnd={onFileUploadEnd}
										/>
									</Grid.Col>
								))}
							</Grid>
						</Flex>
						{!shouldShowCertificateSection && (
							<>
								<Grid>
									{fields?.map((certificateItem, index) => {
										return (
											<CertificateCard
												certificateItem={certificateItem}
												key={index}
												removeCertificate={removeCertificate}
												handleUpdateCertificate={handleUpdateCertificate}
												index={index}
											/>
										);
									})}
								</Grid>
								<SubmitCertificateModal
									addCertificate={addCertificate}
									updateCertificate={updateCertificate}
									isSubmitCertificateModalOpened={isSubmitCertificateModalOpened}
									openSubmitCertificateModal={openSubmitCertificateModal}
									closeSubmitCertificateModal={closeSubmitCertificateModal}
									certificateData={certificateData}
									setCertificateData={setCertificateData}
									handlerComponent={
										<KbButton
											schema={{
												type: 'button',
												label: t('add_certificates'),
												fullWidth: false,
												variant: 'light'
											}}
											onClick={openSubmitCertificateModal}
										/>
									}
								/>
							</>
						)}
						{error?.message && (
							<Box mt="lg">
								<KbBlockquoteMessage>
									<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.message}</Text>
								</KbBlockquoteMessage>
							</Box>
						)}
					</form>
				</FormProvider>
			</KbModal>
		</>
	);
};
