import React from 'react';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {Box, Text, Grid} from '@mantine/core';
import {MODAL_SIZE, Size, KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {handleFormErrors} from '@bloovo/web-core/error';
import {usePublicJobReferModal} from '@jobs/_lib/hooks/use-public-job-refer-modal';
import {PublicJobReferModalProps} from '@jobs/_lib/models/public-job-search.interface';

const PublicJobReferModal: React.FC<PublicJobReferModalProps> = ({jobId, jobTitle, opened, onClose}) => {
	const t = useTranslations('public_jobs');
	const {
		methods,
		loading,
		submitError,
		inputSchema,
		isUploading,
		loadingDelete,
		onSubmit,
		onFileUploadStart,
		onFileUploadEnd,
		handleClose
	} = usePublicJobReferModal({jobId, jobTitle});

	const onModalClose = async () => {
		await handleClose();
		onClose();
	};

	const topFields = inputSchema.slice(0, 5);
	const bottomFields = inputSchema.slice(5);

	return (
		<KbModal
			opened={opened}
			setOpened={onModalClose}
			onCloseModal={onModalClose}
			modalSchema={{
				title: t('upload_cv'),
				size: MODAL_SIZE.XL as Size,
				submitLabel: t('upload_now'),
				closeLabel: t('cancel'),
				type: 'submit',
				disabled: isUploading || loadingDelete || loading
			}}
			onSubmitClick={methods.handleSubmit(onSubmit, handleFormErrors)}
			allowedUserTypes={[USER_TYPE.ADMIN, USER_TYPE.JOBSEEKER]}
		>
			<FormProvider {...methods}>
				<Box>
					<Grid gutter="md" mb="xl">
						{topFields.map((schema) => (
							<Grid.Col key={schema.name} span={schema.columnsSpan}>
								<KbInputsRenderer
									inputSchema={schema}
									onFileUploadStart={onFileUploadStart}
									onFileUploadEnd={onFileUploadEnd}
								/>
							</Grid.Col>
						))}
					</Grid>

					<Box p="lg" bg="misc.1" style={{borderRadius: 'var(--mantine-radius-md)'}}>
						<Grid gutter="xl">
							{bottomFields.map((schema) => (
								<Grid.Col key={schema.name} span={schema.columnsSpan}>
									<KbInputsRenderer
										inputSchema={schema}
										onFileUploadStart={onFileUploadStart}
										onFileUploadEnd={onFileUploadEnd}
									/>
								</Grid.Col>
							))}
						</Grid>
					</Box>
				</Box>
				{submitError && (
					<Box mt="lg">
						<KbBlockquoteMessage>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>{submitError}</Text>
						</KbBlockquoteMessage>
					</Box>
				)}
			</FormProvider>
		</KbModal>
	);
};

export default PublicJobReferModal;
