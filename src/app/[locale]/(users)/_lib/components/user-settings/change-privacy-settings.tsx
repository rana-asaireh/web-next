'use client';

import React from 'react';
import {Box, Stack, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {InputSchema, KbInputsRenderer, KbButton} from '@bloovo/web-core/ui';
import PasswordVerificationModal from '@users/_lib/components/user-settings/password-verification-modal';
import {useWithdrawConsentSection} from '@users/_lib/hooks/user-settings/use-withdraw-consent-section';
import {useDeleteAccountSection} from '@users/_lib/hooks/user-settings/use-delete-account-section';

export const ChangePrivacySettings = (): React.ReactNode => {
	const t = useTranslations('user_settings');

	const {
		methods: withdrawMethods,
		withdrawConsentSchema,
		withdrawConsentModalOpened,
		handleInputChange: handleWithdrawInputChange,
		handleCloseModal: handleCloseWithdrawModal,
		handleWithdrawConsentSubmit,
		isConsentWithdrawn
	} = useWithdrawConsentSection();

	const {
		methods: deleteMethods,
		deleteAccountModalOpened,
		openDeleteAccountModal,
		closeDeleteAccountModal,
		handleDeleteAccountSubmit
	} = useDeleteAccountSection();

	return (
		<Stack gap="xl">
			<FormProvider {...withdrawMethods}>
				<form>
					<Box>
						<Text fw={500} size="lg" mb="xs">
							{t('withdraw_consent')}
						</Text>
						{withdrawConsentSchema.map((inputSchema: InputSchema) => (
							<KbInputsRenderer
								inputSchema={{
									...inputSchema,
									disabled:
										(withdrawMethods.formState.isSubmitting && !withdrawConsentModalOpened) ||
										!!isConsentWithdrawn
								}}
								onInputChange={handleWithdrawInputChange}
								key={inputSchema.name}
							/>
						))}
					</Box>
				</form>
			</FormProvider>
			<PasswordVerificationModal
				opened={withdrawConsentModalOpened}
				close={handleCloseWithdrawModal}
				title={t('withdraw_consent')}
				body={t('are_you_sure_you_want_to_withdraw')}
				onSubmit={handleWithdrawConsentSubmit}
			/>
			<FormProvider {...deleteMethods}>
				<form>
					<Box>
						<Text fw={500} size="lg" mb="xs">
							{t('delete_account')}
						</Text>
						<KbButton
							schema={{
								label: t('delete_account'),
								size: 'lg',
								fullWidth: false,
								loading: deleteMethods.formState.isSubmitting,
								disabled: deleteMethods.formState.isSubmitting && !deleteAccountModalOpened
							}}
							onClick={openDeleteAccountModal}
						/>
					</Box>
				</form>
			</FormProvider>
			<PasswordVerificationModal
				opened={deleteAccountModalOpened}
				close={closeDeleteAccountModal}
				title={t('delete_account')}
				body={t('are_you_sure_you_want_to_delete_account')}
				hint={t('if_you_delete_the_data')}
				onSubmit={handleDeleteAccountSubmit}
			/>
		</Stack>
	);
};

export default ChangePrivacySettings;
