'use client';

import React from 'react';
import {Box, Divider, Stack, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {useTechnicalSupportDeleteRecordsForm} from '@system-admin/_lib/hooks/technical-support/use-technical-support-delete-records-form';
import {TechnicalSupportDeletePasswordModal} from '@system-admin/_lib/components/technical-support/technical-support-delete-password-modal';

export const TechnicalSupportDeleteRecordsForm = (): React.ReactElement => {
	const t = useTranslations('technical_support');
	const [isPasswordModalOpened, {open: openPasswordModal, close: closePasswordModal}] = useDisclosure(false);
	const {
		methods,
		deleteRecordsSchema,
		getDeleteFormValues,
		onAfterRecordsDeleted,
		selectedModel,
		modelObjectInputCacheId,
		setModelObjectInputCacheId
	} = useTechnicalSupportDeleteRecordsForm();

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
									<KbInputsRenderer inputSchema={deleteRecordsSchema[0]} />
									<KbInputsRenderer
										key={`${deleteRecordsSchema[1].name}-${selectedModel}-${modelObjectInputCacheId}`}
										inputSchema={deleteRecordsSchema[1]}
									/>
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
				getDeleteFormValues={getDeleteFormValues}
				onAfterRecordsDeleted={onAfterRecordsDeleted}
				modelObjectInputCacheId={setModelObjectInputCacheId}
			/>
		</>
	);
};
