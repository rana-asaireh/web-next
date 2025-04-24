import React from 'react';
import {Box, Container, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import AuthCardHeader from '@auth/_lib/components/auth-card-header/auth-card-header';
import SignupCards from './signup-cards';
import SignupFormContinueButton from './signup-form-continue-button';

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
				<Box mt="lg">
					<SignupFormContinueButton />
				</Box>
			</Stack>
		</Container>
	);
};

export default SignupForm;
