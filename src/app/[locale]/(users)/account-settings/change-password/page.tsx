import {ReactNode} from 'react';
import {Stack} from '@mantine/core';
import {ChangePassword} from '@users/_lib/components/account-settings/change-password';

const ChangePasswordPage = (): ReactNode => {
	return (
		<Stack gap="lg" maw={600}>
			<ChangePassword />
		</Stack>
	);
};

export default ChangePasswordPage;
