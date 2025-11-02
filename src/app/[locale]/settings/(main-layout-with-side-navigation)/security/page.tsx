import {Card, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import ChangePasswordForm from '@auth/_lib/components/security/change-password-form';

const SecuritySettings = (): React.ReactNode => {
	const t = useTranslations('settings');

	return (
		<>
			<Title order={3} pb="md">
				{t('password_and_security')}
			</Title>
			<Card p="lg">
				<Stack>
					<ChangePasswordForm />

					{/* //TODO: we will handle to MFA ticket */}
					{/*<Divider my="sm" />*/}
					{/*<Title order={6} fz={16}>*/}
					{/*	{t('mfa_settings')}*/}
					{/*</Title>*/}
					{/*<MultiFactorAuthenticationSettings />*/}
				</Stack>
			</Card>
		</>
	);
};

export default SecuritySettings;
