'use client';

import React, {useState} from 'react';
import {Box, Stack, Text, Switch} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {useChangePrivacySettings} from '@users/_lib/hooks/account-settings/use-change-privacy-settings';
import {isJobSeeker} from '@users/_lib/utils/user-type';
import PasswordVerificationModal from '@users/_lib/components/account-settings/password-verification-modal';
import {IJobseekerUserData} from '@users/_lib/models/user-data.interface';

export const ChangePrivacySettings = (): React.ReactNode => {
	const t = useTranslations('account_settings');
	const {loading, withdrawConsent, deleteAccount, user} = useChangePrivacySettings();
	const [withdrawConsentModalOpened, setWithdrawConsentModalOpened] = useState(false);
	const [deleteAccountModalOpened, setDeleteAccountModalOpened] = useState(false);
	const isJobseeker = user ? isJobSeeker({userType: user.type}) : false;
	const isConsentWithdrawn = isJobseeker && user ? (user as IJobseekerUserData).consent_withdrawal_date : undefined;
	const handleWithdrawConsentToggle = (event: React.ChangeEvent<HTMLInputElement>) => {
		// If switching to ON (withdrawing consent)
		if (event.currentTarget.checked) {
			setWithdrawConsentModalOpened(true);
		}
		// If switching to OFF (undoing withdrawal), we might need another API call
		// but legacy code seems to only handle the withdrawal.
	};
	const handleWithdrawConsentSubmit = async (password: string) => {
		await withdrawConsent(password);
	};
	const handleDeleteAccountSubmit = async (password: string) => {
		await deleteAccount(password);
	};
	// Privacy settings are only for jobseekers in legacy code
	if (!isJobseeker) {
		return (
			<Text size="sm" c="dimmed">
				{t('no_privacy_settings_for_employer')}
			</Text>
		);
	}

	return (
		<Stack gap="xl">
			<Box>
				<Text fw={500} size="lg" my="xs">
					{t('withdraw_consent')}
				</Text>
				<Switch
					label={t('withdraw_my_consent')}
					checked={!!isConsentWithdrawn}
					onChange={handleWithdrawConsentToggle}
					disabled={loading || !!isConsentWithdrawn}
				/>
			</Box>
			<Box>
				<Text fw={500} size="lg" mb="xs">
					{t('delete_account')}
				</Text>
				<KbButton
					schema={{
						label: t('delete_account'),
						type: 'button',
						size: 'lg',
						fullWidth: false,
						loading,
						disabled: loading,
						variant: 'filled',
						color: 'primary'
					}}
					onClick={() => setDeleteAccountModalOpened(true)}
				/>
			</Box>
			<PasswordVerificationModal
				opened={withdrawConsentModalOpened}
				setOpened={setWithdrawConsentModalOpened}
				title={t('withdraw_consent')}
				body={t('are_you_sure_you_want_to_withdraw')}
				onSubmit={handleWithdrawConsentSubmit}
				loading={loading}
				type="danger"
			/>
			<PasswordVerificationModal
				opened={deleteAccountModalOpened}
				setOpened={setDeleteAccountModalOpened}
				title={t('delete_account')}
				body={t('are_you_sure_you_want_to_delete_account')}
				hint={t('if_you_delete_the_data')}
				onSubmit={handleDeleteAccountSubmit}
				loading={loading}
				type="danger"
			/>
		</Stack>
	);
};

export default ChangePrivacySettings;
