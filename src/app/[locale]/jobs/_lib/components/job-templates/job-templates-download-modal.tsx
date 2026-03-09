import React, {ReactElement} from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {FormProvider} from 'react-hook-form';
import {KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {Box, Text} from '@mantine/core';
import {handleFormErrors} from '@bloovo/web-core/error';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IJobTemplatesDownloadModalProps} from '@jobs/_lib/models/job-templates/job-templates-interface';
import {useDownloadJobTemplates} from '@jobs/_lib/hooks/job-templates/use-download-job-templates';

export const JobTemplatesDownloadModal = ({
	closeDownloadModal,
	isDownloadModalOpened,
	onSubmit,
	isSubmitting,
	error
}: IJobTemplatesDownloadModalProps): ReactElement => {
	const t = useTranslations('job_templates');
	const {methods, inputSchema} = useDownloadJobTemplates({isDownloadModalOpened});

	return (
		<KbModal
			modalSchema={{
				closeIcon: true,
				title: t('job_templates_download_title'),
				type: 'submit',
				disabled: isSubmitting
			}}
			onSubmitClick={methods.handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isSubmitting}
			onCloseModal={closeDownloadModal}
			opened={isDownloadModalOpened}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
					{inputSchema?.map((schema) => <KbInputsRenderer inputSchema={schema} key={schema.name} />)}
				</form>
			</FormProvider>
			{error?.message && (
				<Box mt="lg">
					<KbBlockquoteMessage>
						<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.message}</Text>
					</KbBlockquoteMessage>
				</Box>
			)}
		</KbModal>
	);
};
