'use client';

import React from 'react';
import {Stack} from '@mantine/core';
import WithdrawConsentSection from '@users/_lib/components/account-settings/withdraw-consent-section';
import DeleteAccountSection from '@users/_lib/components/account-settings/delete-account-section';

export const ChangePrivacySettings = (): React.ReactNode => {
	return (
		<Stack gap="xl">
			<WithdrawConsentSection />
			<DeleteAccountSection />
		</Stack>
	);
};

export default ChangePrivacySettings;
