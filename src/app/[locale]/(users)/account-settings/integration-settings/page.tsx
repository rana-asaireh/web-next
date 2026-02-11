import {ReactNode} from 'react';
import {Stack} from '@mantine/core';
import {IntegrationSettings} from '@users/_lib/components/account-settings/integration-settings';

const ChangeIntegrationSettingsPage = (): ReactNode => {
	return (
		<Stack gap="lg" maw={600}>
			<IntegrationSettings />
		</Stack>
	);
};

export default ChangeIntegrationSettingsPage;
