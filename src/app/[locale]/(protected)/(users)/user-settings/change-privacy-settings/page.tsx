import {ReactNode} from 'react';
import {Stack} from '@mantine/core';
import WithdrawConsentSection from '@users/_lib/components/user-settings/withdraw-consent-section';
import DeleteAccountSection from '@users/_lib/components/user-settings/delete-account-section';

const ChangePrivacySettingsPage = (): ReactNode => {
	return (
		<Stack gap="xl">
			<WithdrawConsentSection />
			<DeleteAccountSection />
		</Stack>
	);
};

export default ChangePrivacySettingsPage;
