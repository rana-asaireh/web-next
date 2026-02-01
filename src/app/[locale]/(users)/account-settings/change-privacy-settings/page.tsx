import {ReactNode} from 'react';
import {Flex} from '@mantine/core';
import {ChangePrivacySettings} from '@users/_lib/components/account-settings/change-privacy-settings';

const ChangePrivacySettingsPage = (): ReactNode => {
	return (
		<Flex direction="column" gap="lg" maw={600}>
			<ChangePrivacySettings />
		</Flex>
	);
};

export default ChangePrivacySettingsPage;
