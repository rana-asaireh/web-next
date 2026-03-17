'use client';

import React from 'react';
import {IconArrowBarUp} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {KbBlockquoteMessage, KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useScreen} from '@bloovo/web-core/hooks';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useUploadCv} from '@agency/_lib/hooks/use-upload-cv';
import {handleFormErrors} from '@bloovo/web-core/error';
import {Box, Grid, GridCol, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

interface IUploadCvModalProps {
	jobPostId?: string;
	onSuccess?: () => void;
}

export const UploadCvModal = ({jobPostId}: IUploadCvModalProps): React.ReactElement => {
	const {isMediumScreen} = useScreen();
	const {methods, inputSchema, onSubmit, isUploadCvModalOpened, openUploadCvModal, closeUploadCvModal, error} =
		useUploadCv({
			jobPostId
		});
	const t = useTranslations('agency');

	return (
		<>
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
			<KbModal
				modalSchema={{
					closeIcon: true,
					title: t('upload_cv'),
					submitLabel: t('upload_now'),
					size: 'xl'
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
