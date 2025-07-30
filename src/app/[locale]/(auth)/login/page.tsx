'use client';

import AuthWrapper from '@auth/_lib/components/auth-wrapper/auth-wrapper';
import LoginFormNote from '@auth/_lib/components/login/login-form-note';
import AuthFormsCard from '@auth/_lib/components/auth-forms-card/auth-forms-card';
import {Stack, Text, Title} from '@mantine/core';
import AuthCardHeader from '@auth/_lib/components/auth-card-header/auth-card-header';
import {useTranslations} from 'next-intl';
import LoginForm from '@auth/_lib/components/login/login-form';
import React from 'react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const Login: React.FC = () => {
	const t = useTranslations('auth');

	return (
		<AuthWrapper children2={<LoginFormNote />}>
			<AuthFormsCard>
				<Stack gap="lg">
					<AuthCardHeader
						title={
							<Title order={3} c={LAYOUT_COLORS.HEADING}>
								{t('login_title')}
							</Title>
						}
						subtitle={
							<Text size="lg" c={LAYOUT_COLORS.SUB_HEADING}>
								{t('login_subtitle')}
							</Text>
						}
						gap="sm"
					/>
					<LoginForm />
				</Stack>
			</AuthFormsCard>
		</AuthWrapper>
	);
};

export default Login;
