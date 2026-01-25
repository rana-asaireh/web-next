'use client';

import {ReactNode} from 'react';
import {Flex} from '@mantine/core';
import {ChangePassword} from '@users/_lib/components/account-settings/change-password';

const ChangePasswordPage = (): ReactNode => {
	return (
		<Flex direction="column" gap="lg" maw={600}>
			<ChangePassword />
		</Flex>
	);
};

export default ChangePasswordPage;
