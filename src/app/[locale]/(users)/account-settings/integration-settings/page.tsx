'use client';

import {ReactNode} from 'react';
import {Flex} from '@mantine/core';
import {IntegrationSettings} from '@users/_lib/components/account-settings/integration-settings';

const ChangeIntegrationSettingsPage = (): ReactNode => {
	return (
		<Flex direction="column" gap="lg" maw={600}>
			<IntegrationSettings />
		</Flex>
	);
};

export default ChangeIntegrationSettingsPage;
