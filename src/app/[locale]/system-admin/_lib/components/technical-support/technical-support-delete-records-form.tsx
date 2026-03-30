'use client';

import React from 'react';
import {Box, Divider, Stack, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {KbButton, KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {useTechnicalSupportDeleteRecordsForm} from '@system-admin/_lib/hooks/technical-support/use-technical-support-delete-records-form';
import {TechnicalSupportDeletePasswordModal} from '@system-admin/_lib/components/technical-support/technical-support-delete-password-modal';

export const TechnicalSupportDeleteRecordsForm = (): React.ReactElement => {
	const t = useTranslations('technical_support');
	const [isPasswordModalOpened, {open: openPasswordModal, close: closePasswordModal}] = useDisclosure(false);
	const {methods, deleteRecordsSchema, getDeleteContext, onAfterDelete, selectedModel} =
		useTechnicalSupportDeleteRecordsForm();

	return (
		<>
			<Text fw={500} p="md">
				{t('delete_records')}
			</Text>
			<Divider />
			<Box p="md">
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(openPasswordModal, handleFormErrors)}>
						<Stack gap="md" align="flex-start">
							<Box w="44%">
								<Stack gap="md">
									{deleteRecordsSchema.map((schema: InputSchema) => (
										<KbInputsRenderer
											key={`${schema.name}-${selectedModel}`}
											inputSchema={schema}
										/>
									))}
								</Stack>
							</Box>
							<KbButton
								schema={{
									type: 'submit',
									label: t('delete_records_by_ids'),
									loading: methods.formState.isSubmitting,
									disabled: methods.formState.isSubmitting,
									fullWidth: false
								}}
							/>
						</Stack>
					</form>
				</FormProvider>
			</Box>
			<TechnicalSupportDeletePasswordModal
				isPasswordModalOpened={isPasswordModalOpened}
				onRequestClose={closePasswordModal}
				getDeleteContext={getDeleteContext}
				onAfterDelete={onAfterDelete}
			/>
		</>
	);
};
