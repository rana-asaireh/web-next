'use client';

import React from 'react';
import {Group, Stack, Text} from '@mantine/core';
import AuthWrapperBackground from '../auth-wrapper-background/auth-wrapper-background';
import {ROUTES} from '@auth/_lib/constants/routes.constants';
import {useTranslations} from 'next-intl';
import SignupForm from './signup-form';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const SignupWrapper = (): React.ReactNode => {
	const t = useTranslations('auth');

	return (
		<AuthWrapperBackground>
			<Stack align="center" gap={0} mt="5rem">
				<SignupForm />
				<Group gap="sm">
					<Text>{t('already_have_account')}</Text>
					<KbLink href={ROUTES.LOGIN}>{t('sign_in')}</KbLink>
				</Group>
			</Stack>
		</AuthWrapperBackground>
	);
};

export default SignupWrapper;
