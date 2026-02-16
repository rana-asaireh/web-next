'use client';

import React from 'react';
import {Box, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import PasswordVerificationModal from '@users/_lib/components/account-settings/password-verification-modal';
import {useDeleteAccountSection} from '@users/_lib/hooks/account-settings/use-delete-account-section';

export const DeleteAccountSection = (): React.ReactNode => {
	const t = useTranslations('job_seeker');
	const {
		methods,
		deleteAccountModalOpened,
		openDeleteAccountModal,
		closeDeleteAccountModal,
		handleDeleteAccountSubmit
	} = useDeleteAccountSection();

	return (
		<>
			<FormProvider {...methods}>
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
								loading: methods.formState.isSubmitting,
								disabled: methods.formState.isSubmitting && !deleteAccountModalOpened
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
		</>
	);
};

export default DeleteAccountSection;
