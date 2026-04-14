import React from 'react';
import {IconArrowBarUp} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {KbBlockquoteMessage, KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useScreen} from '@bloovo/web-core/hooks';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useUploadCv} from '@users/_lib/hooks/use-upload-cv';
import {handleFormErrors} from '@bloovo/web-core/error';
import {Box, Flex, Grid, GridCol, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useFileUpload} from '@bloovo/web-core/inputs';
import {IUploadCvModalProps} from '@users/_lib/models/user.interface';
import {CertificateCard} from '@users/_lib/components/candidate-certificate/certificate-card';
import {AddCertificateModal} from '@users/_lib/components/candidate-certificate/add-certificate-modal';

export const UploadCvModal = ({
	jobPostId,
	agencyId,
	shouldShowCertificateSection,
	uploadCvExternalHandlerComponent,
	isUploadCvModalOpened,
	openUploadCvModal,
	closeUploadCvModal
}: IUploadCvModalProps): React.ReactElement => {
	const {isMediumScreen} = useScreen();
	const t = useTranslations('agency');

	const {isUploading, onFileUploadStart, onFileUploadEnd} = useFileUpload();
	const {
		methods,
		inputSchema,
		onSubmit,
		error,
		closeAddCertificateModal,
		openAddCertificateModal,
		isAddCertificateModalOpened,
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
			{uploadCvExternalHandlerComponent ? (
				uploadCvExternalHandlerComponent
			) : (
				<KbButton
					schema={{
						size: 'lg',
						label: t('upload_cv'),
						rightSection: <IconArrowBarUp size={20} stroke={2} />,
						variant: 'light',
						fullWidth: !!isMediumScreen
					}}
					onClick={openUploadCvModal}
				/>
			)}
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
								<GridCol key={schema.name} span={schema.columnsSpan}>
									<KbInputsRenderer inputSchema={schema} />
								</GridCol>
							))}
						</Grid>
						<Flex bg="#f6f7fb" my="md" p="md" direction={'column'} bdrs={'md'}>
							{!shouldShowCertificateSection && <Text>{t('summary')}</Text>}
							<Grid gutter="md" mt="md">
								{fileUploadFields?.map((schema) => (
									<GridCol key={schema.name} span={schema.columnsSpan}>
										<KbInputsRenderer
											inputSchema={schema}
											onFileUploadStart={onFileUploadStart}
											onFileUploadEnd={onFileUploadEnd}
										/>
									</GridCol>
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
								<AddCertificateModal
									addCertificate={addCertificate}
									updateCertificate={updateCertificate}
									isAddCertificateModalOpened={isAddCertificateModalOpened}
									openAddCertificateModal={openAddCertificateModal}
									closeAddCertificateModal={closeAddCertificateModal}
									certificateData={certificateData}
									setCertificateData={setCertificateData}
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
