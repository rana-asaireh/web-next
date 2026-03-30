'use client';

import React from 'react';
import {Box, Divider, Stack, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useTechnicalSupportChangeEmailForm} from '@system-admin/_lib/hooks/technical-support/use-technical-support-change-email-form';

export const TechnicalSupportChangeEmailForm = (): React.ReactElement => {
	const t = useTranslations('technical_support');
	const {
		methods,
		changeEmailSchema,
		isConfirmModalOpened,
		closeConfirmModal,
		onRequestChangeEmail,
		onConfirmChangeEmailClick
	} = useTechnicalSupportChangeEmailForm();

	return (
		<>
			<Text fw={500} p="md">
				{t('change_email')}
			</Text>
			<Divider />
			<Box p="md">
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(onRequestChangeEmail, handleFormErrors)}>
						<Stack gap="md" align="flex-start">
							<Box w="44%">
								<Stack gap="md">
									{changeEmailSchema.map((schema) => (
										<KbInputsRenderer key={schema.name} inputSchema={schema} />
									))}
								</Stack>
							</Box>
							<KbButton
								schema={{
									type: 'submit',
									label: t('change_email'),
									loading: methods.formState.isSubmitting && !isConfirmModalOpened,
									disabled: methods.formState.isSubmitting && !isConfirmModalOpened,
									fullWidth: false
								}}
							/>
						</Stack>
					</form>
				</FormProvider>
			</Box>
			<KbModal
				modalSchema={{
					title: t('confirmation'),
					type: 'submit',
					closeIcon: true,
					submitLabel: t('submit'),
					closeLabel: t('close')
				}}
				opened={isConfirmModalOpened}
				onCloseModal={closeConfirmModal}
				onSubmitClick={onConfirmChangeEmailClick}
				isModalFooterDisabled={methods.formState.isSubmitting}
			>
				<Stack gap="md">
					<Text size="md">{t('are_you_sure_you_want_to_change_email')}</Text>
				</Stack>
			</KbModal>
		</>
	);
};
