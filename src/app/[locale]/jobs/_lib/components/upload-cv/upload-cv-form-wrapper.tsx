import React, {ReactNode, useEffect, useState} from 'react';
import {Text, Flex, Divider} from '@mantine/core';
import {FieldValues, FormProvider, useForm} from 'react-hook-form';
import {ITranslateFunction} from '@/core/models/translation.interface';

import {handleFormErrors} from '@/core/error/error';
import useUploadCv from './hooks/use-upload-cv';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchemaForVisibleFields} from '@/core/utils/validations/schema-validations/form-schema.validation';
import UploadCVCertificates from './upload-cv-certificates/cv-certificates-wrapper';
import JbBlockquoteMessage from '@/core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {useJobs} from '@jobs/_lib/hooks/use-jobs';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import UploadCvFormInputs from './upload-cv-form-inputs';
import useFileUpload from '@/core/ui/components/jb-inputs/jb-file-input/hooks/use-file-upload';
import JbModal from '@/core/ui/components/jb-modal/jb-modal';
import {MODAL_SIZE} from '@/core/ui/components/jb-modal/models/modal.type';
import {Size} from '@core/ui/components/models/input-base.type';

const UploadCvFormWrapper = ({
	jobId,
	opened,
	t,
	closeCertificateModal
}: {
	jobId: string;
	opened: boolean;
	t: ITranslateFunction;
	closeCertificateModal: () => void;
}): ReactNode => {
	const [isOpenCertificateForm, setOpenCertificateForm] =
		useState<boolean>(false);
	const {jobPostData} = useJobs({jobPostId: jobId});
	const {
		isUploading,
		loadingDelete,
		onFileUploadStart,
		onFileUploadEnd,
		deleteFileFromServer
	} = useFileUpload();

	const {
		error,
		handleSubmitUploadCvModal,
		loading,
		handleCancelCVForm,
		changeVisibleField,
		visibleFields,
		uploadCvMainInformationSchema,
		uploadCvMediaSchema,
		uploadCvCertificateSchema
	} = useUploadCv({
		jobId,
		t
	});

	const methods = useForm({
		resolver: zodResolver(
			createZodSchemaForVisibleFields({
				inputSchema: [
					...uploadCvMainInformationSchema,
					...uploadCvMediaSchema,
					...uploadCvCertificateSchema
				],
				visibleFields,
				validateDependencyFields: true
			})
		)
	});
	const onSubmitForm = (fieldData: FieldValues) => {
		handleSubmitUploadCvModal({
			fieldData: {
				jobPost: jobId,
				jobseeker: {
					...fieldData.jobseeker,
					certificates: methods.watch('certificates')
				}
			},
			jobTitle: jobPostData?.jobInformation?.jobTitle || '',
			close: closeCertificateModal
		});
	};

	useEffect(() => {
		changeVisibleField({isOpenCertificateForm});
	}, [isOpenCertificateForm]);

	return (
		<JbModal
			modalSchema={{
				size: MODAL_SIZE.XL as Size,
				title: t('upload_cv'),
				withoutFooter: true
			}}
			opened={opened}
			setOpened={closeCertificateModal}
		>
			<FormProvider {...methods}>
				<UploadCvFormInputs
					inputSchema={uploadCvMainInformationSchema}
					onFileUploadStart={onFileUploadStart}
					onFileUploadEnd={onFileUploadEnd}
				/>
				<Divider my="md" />
				<UploadCvFormInputs
					inputSchema={uploadCvMediaSchema}
					onFileUploadStart={onFileUploadStart}
					onFileUploadEnd={onFileUploadEnd}
				/>
				<UploadCVCertificates
					t={t}
					methods={methods}
					setOpenCertificateForm={setOpenCertificateForm}
				/>
				{error?.message && (
					<JbBlockquoteMessage>
						<Text c={LAYOUT_COLORS.DANGER_COLOR}>
							{error?.message}
						</Text>
					</JbBlockquoteMessage>
				)}
				<Flex justify="flex-end" gap="md" py="lg">
					<JbButton
						schema={{
							label: t('cancel'),
							fullWidth: false,
							variant: 'default',
							loading: loadingDelete,
							disabled: loadingDelete || isUploading
						}}
						onClick={() =>
							handleCancelCVForm({
								closeCertificateModal,
								methods,
								deleteFileFromServer
							})
						}
					/>
					<JbButton
						schema={{
							label: t('upload_now'),
							fullWidth: false,
							loading: loading,
							disabled: loading || isUploading
						}}
						onClick={methods.handleSubmit(
							onSubmitForm,
							handleFormErrors
						)}
					/>
				</Flex>
			</FormProvider>
		</JbModal>
	);
};

export default UploadCvFormWrapper;
