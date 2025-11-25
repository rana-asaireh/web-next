import React from 'react';
import {Box, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useImportUsersModal} from '@users/_lib/hooks/users-list/use-import-users-modal';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';

const AdminUsersImportModal = ({
	opened,
	onClose
}: {
	opened: boolean;
	onClose: () => void;
}): React.ReactNode => {
	const t = useTranslations('users_list');
	const {
		methods,
		inputsSchema,
		isLoading,
		errorsList,
		onSubmit,
		getFormattedErrorMessage,
		clearErrors,
		isUploadingFile,
		resetForm,
		handleFileUploadStart,
		handleFileUploadEnd
	} = useImportUsersModal();

	const handleModalClose = () => {
		resetForm();
		onClose();
	};

	return (
		<KbModal
			modalSchema={{
				size: 'md',
				title: t('import_users_modal_header'),
				submitLabel: t('done_button_label'),
				closeLabel: t('close_button_label'),
				type: 'submit',
				disabled: isLoading,
				closeIcon: true
			}}
			isModalFooterDisabled={isLoading || isUploadingFile}
			opened={opened}
			onCloseModal={handleModalClose}
			onSubmitClick={methods.handleSubmit(
				(values) => onSubmit(values, {onClose}),
				handleFormErrors
			)}
			setOpened={onClose}
			allowedUserTypes={[]}
		>
			<FormProvider {...methods}>
				{inputsSchema.map((schema) => (
					<KbInputsRenderer
						inputSchema={schema}
						key={schema.name}
						onFileUploadStart={() => {
							handleFileUploadStart();
							clearErrors();
						}}
						onFileUploadEnd={handleFileUploadEnd}
						onFileDeleted={clearErrors}
					/>
				))}
				{errorsList?.length > 0 && (
					<Box mt="md">
						<KbBlockquoteMessage>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{errorsList.map((error, errorIndex) => (
									<Box key={`${error.line}-${errorIndex}`}>
										{getFormattedErrorMessage({error})}
									</Box>
								))}
							</Text>
						</KbBlockquoteMessage>
					</Box>
				)}
			</FormProvider>
		</KbModal>
	);
};

export default AdminUsersImportModal;
