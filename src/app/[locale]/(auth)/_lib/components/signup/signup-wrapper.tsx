import React from 'react';
import {Group, Stack, Text} from '@mantine/core';
import AuthWrapperBackground from '../auth-wrapper-background/auth-wrapper-background';
import {ROUTES} from '@auth/_lib/constants/constants';
import {useTranslations} from 'next-intl';
import JbLink from '@/core/ui/components/jb-link/jb-link';
import SignupForm from './signup-form';

const SignupWrapper = (): React.ReactNode => {
	const t = useTranslations('auth');

	return (
		<AuthWrapperBackground>
			<Stack align="center" gap={0} mt="5rem">
				<SignupForm />
				<Group gap="sm">
					<Text>{t('already_have_account')}</Text>
					<JbLink href={ROUTES.LOGIN}>{t('sign_in')}</JbLink>
				</Group>
			</Stack>
		</AuthWrapperBackground>
	);
};

export default SignupWrapper;
