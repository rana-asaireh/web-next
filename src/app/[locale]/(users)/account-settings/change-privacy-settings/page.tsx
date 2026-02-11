import {ReactNode} from 'react';
import {Stack} from '@mantine/core';
import {ChangePrivacySettings} from '@users/_lib/components/account-settings/change-privacy-settings';

const ChangePrivacySettingsPage = (): ReactNode => {
	return (
		<Stack gap="lg" maw={600}>
			<ChangePrivacySettings />
		</Stack>
	);
};

export default ChangePrivacySettingsPage;
