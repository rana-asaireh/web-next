import React from 'react';
import {Container, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import AuthCardHeader from '@auth/_lib/components/auth-card-header/auth-card-header';
import SignupCards from './signup-cards';

const SignupForm = (): React.ReactNode => {
	const t = useTranslations('auth');

	return (
		<Container size="xl" py="xl">
			<Stack gap="xl">
				<AuthCardHeader
					title={<Title order={1}>{t('welcome_to_jobbit')}</Title>}
					subtitle={<Title order={4}>{t('join_us')}</Title>}
					gap="lg"
				/>
				<SignupCards />
			</Stack>
		</Container>
	);
};

export default SignupForm;
