'use client';

import React from 'react';
import {Stack, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useTechnicalSupportDeletePasswordModal} from '@system-admin/_lib/hooks/technical-support/use-technical-support-delete-password-modal';
import {ITechnicalSupportDeletePasswordModalProps} from '@system-admin/_lib/models/technical-support.interface';

export const TechnicalSupportDeletePasswordModal = ({
	isPasswordModalOpened,
	onRequestClose,
	getDeleteFormValues,
	onAfterRecordsDeleted,
	modelObjectInputCacheId
}: ITechnicalSupportDeletePasswordModalProps): React.ReactElement => {
	const t = useTranslations('technical_support');
	const {passwordMethods, passwordSchema, confirmDeleteWithPassword, closePasswordModal} =
		useTechnicalSupportDeletePasswordModal({
			getDeleteFormValues,
			onAfterRecordsDeleted: onAfterRecordsDeleted,
			onRequestClose,
			modelObjectInputCacheId
		});

	return (
		<KbModal
			modalSchema={{
				title: t('confirmation'),
				type: 'submit',
				closeIcon: true,
				submitLabel: t('submit'),
				closeLabel: t('close')
			}}
			opened={isPasswordModalOpened}
			onCloseModal={closePasswordModal}
			onSubmitClick={passwordMethods.handleSubmit(
				(data) => confirmDeleteWithPassword({...data, close: closePasswordModal}),
				handleFormErrors
			)}
			isModalFooterDisabled={passwordMethods.formState.isSubmitting}
		>
			<Stack gap="xs">
				<Text size="md">{t('you_are_about_to_permanently_delete')}</Text>
				<FormProvider {...passwordMethods}>
					<Stack gap="xs">
						{passwordSchema.map((schema) => (
							<KbInputsRenderer key={schema.name} inputSchema={schema} />
						))}
					</Stack>
				</FormProvider>
			</Stack>
		</KbModal>
	);
};
