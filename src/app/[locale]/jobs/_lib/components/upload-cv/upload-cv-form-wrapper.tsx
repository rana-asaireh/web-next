import React, {ReactNode} from 'react';
import {Text, Divider} from '@mantine/core';
import {FieldValues, FormProvider} from 'react-hook-form';
import useUploadCv from './hooks/use-upload-cv';
import {useJobs} from '@jobs/_lib/hooks/use-jobs';
import UploadCvFormInputs from './upload-cv-form-inputs';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useFileUpload} from '@bloovo/web-core/inputs';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	KbModal,
	MODAL_SIZE,
	Size,
	KbBlockquoteMessage
} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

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
		uploadCvMainInformationSchema,
		uploadCvMediaSchema
	} = useUploadCv({
		jobId,
		t
	});

	const methods = useZodForm({
		inputSchema: [...uploadCvMainInformationSchema, ...uploadCvMediaSchema],
		validateDependencyFields: true
	});
	const onSubmitForm = (fieldData: FieldValues) => {
		handleSubmitUploadCvModal({
			fieldData: {
				jobPost: jobId,
				...fieldData
			},
			jobTitle: jobPostData?.jobInformation?.jobTitle || '',
			close: closeCertificateModal
		});
	};

	return (
		<KbModal
			modalSchema={{
				size: MODAL_SIZE.XL as Size,
				title: t('upload_cv'),
				submitLabel: t('upload_now'),
				type: 'submit',
				disabled: loadingDelete || isUploading || loading
			}}
			isModalFooterDisabled={loadingDelete || loading}
			opened={opened}
			onCloseModal={() => {
				handleCancelCVForm({
					closeCertificateModal,
					methods,
					deleteFileFromServer
				});
			}}
			onSubmitClick={methods.handleSubmit(onSubmitForm, handleFormErrors)}
			setOpened={closeCertificateModal}
			allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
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
				{error?.message && (
					<KbBlockquoteMessage>
						<Text c={LAYOUT_COLORS.DANGER_COLOR}>
							{error?.message}
						</Text>
					</KbBlockquoteMessage>
				)}
			</FormProvider>
		</KbModal>
	);
};

export default UploadCvFormWrapper;
