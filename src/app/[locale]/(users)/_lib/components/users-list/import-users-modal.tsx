import React from 'react';
import {Box, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {
	KbBlockquoteMessage,
	KbInputsRenderer,
	MODAL_SIZE,
	Size
} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useImportUsersModal} from '@users/_lib/hooks/users-list/use-import-users-modal';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';

interface IImportUsersModalProps {
	opened: boolean;
	onClose: () => void;
}

const ImportUsersModal = ({
	opened,
	onClose
}: IImportUsersModalProps): React.ReactNode => {
	const t = useTranslations('users_list');
	const {
		methods,
		inputsSchema,
		isLoading,
		errorsList,
		onSubmit,
		getFormattedErrorMessage,
		clearErrors,
		isSubmitButtonDisabled,
		resetForm
	} = useImportUsersModal();

	const handleModalClose = () => {
		resetForm();
		onClose();
	};

	return (
		<KbModal
			modalSchema={{
				size: MODAL_SIZE.MD as Size,
				title: t('import_users_modal_header'),
				submitLabel: t('done_button_label'),
				closeLabel: t('close_button_label'),
				type: 'submit',
				disabled: isLoading,
				closeIcon: true
			}}
			isModalFooterDisabled={isLoading}
			isSubmitButtonDisabled={isSubmitButtonDisabled}
			opened={opened}
			onCloseModal={handleModalClose}
			onSubmitClick={methods.handleSubmit(
				(values) => onSubmit(values, {onClose}),
				handleFormErrors
			)}
			setOpened={onClose}
			allowedUserTypes={[]}
		>
			<Box>
				<FormProvider {...methods}>
					{inputsSchema.map((schema) => (
						<KbInputsRenderer
							inputSchema={schema}
							key={schema.name}
							onFileUploadStart={clearErrors}
							onFileDeleted={clearErrors}
						/>
					))}
					{errorsList?.length ? (
						<Box mt="md">
							<KbBlockquoteMessage>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>
									{errorsList.map((error, errorIndex) => (
										<Box
											key={`${error.line}-${errorIndex}`}
										>
											{getFormattedErrorMessage({error})}
										</Box>
									))}
								</Text>
							</KbBlockquoteMessage>
						</Box>
					) : null}
				</FormProvider>
			</Box>
		</KbModal>
	);
};

export default ImportUsersModal;
